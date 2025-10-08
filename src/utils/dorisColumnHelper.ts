import mysql from 'mysql2/promise'


/**
 * @desc Builds a comma-separated list of columns for a SELECT query from the given table.
 *       This function can be used to cast values and make them available in Doris,
 *       especially when the JDBC catalog cannot automatically evaluate types and populate data.
 * @param {mysql.Connection} conn - MySQL connection object to execute queries.
 * @param {string} catalogTable - Name of the table to fetch columns from.
 * @returns {Promise<string>} A string of column names suitable for use in a SELECT statement.
 */
export const buildSelectColumns = async (conn: mysql.Connection, catalogTable: string): Promise<string> => {
    const [columnsResult]: any[] = await conn.query(`SHOW COLUMNS FROM ${catalogTable};`)

    const columns = columnsResult.map((col: any) => {
        if (col.Type.toUpperCase() === "BOOLEAN") {
            return `IF(${col.Field} = 0, 'false', 'true') AS ${col.Field}`;
        }
        return col.Field;
    })

    return columns.join(", ")
}