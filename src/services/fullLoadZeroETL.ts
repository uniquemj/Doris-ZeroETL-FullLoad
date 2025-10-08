import mysql from "mysql2/promise";
import { config } from "../config";
import { Tables } from "../types/tables";
import { buildSelectColumns } from "../utils/dorisColumnHelper";


/**
 * @desc Creates a JDBC catalog in Doris if it does not already exist.
 *       The catalog connects Doris to an external PostgreSQL database using JDBC.
 *       This allows Doris to query the PostgreSQL database as an external source.
 * @param {mysql.Connection} conn - MySQL connection object to execute queries on Doris.
 * @returns {Promise<void>} Resolves when the catalog is created successfully.
 * @throws Will throw an error if the creation query fails.
 */
export const createJDBCCatalogIfNotExists = async (conn: mysql.Connection): Promise<void> =>{
    try{
        const query = `
            CREATE CATALOG IF NOT EXISTS ${config.doris.jdbcCatalog}
            PROPERTIES(
                "type"="jdbc",
                "user"="${config.postgres.user}",
                "password"="${config.postgres.password}",
                "jdbc_url"="jdbc:postgresql://${config.postgres.host}:${config.postgres.port}/${config.postgres.database}",
                "driver_url"="file:///opt/apache-doris/fe/lib/jdbc_drivers/postgresql-42.6.0.jar",
                "driver_class"="org.postgresql.Driver"
            );
        `;
        await conn.query(query);
        console.log(`JDBC Catalog "${config.doris.jdbcCatalog}" created`);
    } catch(err){
        console.error("Failed to create JDBC catalog:", err);
        throw err;
    }
}


/**
 * @desc Performs a Zero ETL (Extract, Transform, Load) operation for the specified tables.
 *       This function creates local materialized tables in Doris from external JDBC tables
 *       without requiring a separate ETL process. It ensures the local database exists,
 *       maps boolean columns to readable values, and creates distributed tables.
 * @param {mysql.Connection} conn - MySQL connection object to execute queries on Doris.
 * @param {Tables[]} tables - Array of table metadata objects containing schema and table names.
 * @returns {Promise<void>} Resolves when all specified tables are materialized locally.
 * @throws Will throw an error if any step in the Zero ETL process fails.
 */
export const zeroETLForTables = async(conn: mysql.Connection, tables: Tables[]): Promise<void> =>{
    try{
        await conn.query(`CREATE DATABASE IF NOT EXISTS ${config.doris.localDatabase};`);
        await conn.query(`USE ${config.doris.localDatabase}`);

        for (const table of tables) {
            const catalogTable = `${config.doris.jdbcCatalog}.${table.schema}.${table.name}`;
            const localTable = table.name;

            console.log(`Processing Zero ETL for table: ${catalogTable}`);

            const selectColumns = await buildSelectColumns(conn, catalogTable)

            const ctQuery = `
              CREATE TABLE IF NOT EXISTS ${localTable} 
              DISTRIBUTED BY HASH(id) BUCKETS 10
              PROPERTIES (
                "replication_num" = "1"
              )
              AS
              SELECT ${selectColumns} FROM ${catalogTable}  
            `
            await conn.query(ctQuery);

            console.log(`Materialized table: ${config.doris.localDatabase}.${localTable}`);
        }
    } catch(err){
        console.error("Zero ETL Failed: ", err)
        throw err;
    } 
}