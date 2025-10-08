import { config } from "./config";
import mysql from 'mysql2/promise';
import { discoverTables } from "./services/postgresService";
import { zeroETLForTables, createJDBCCatalogIfNotExists } from "./services/fullLoadZeroETL";

async function main(){
    let dorisConn: mysql.Connection | null = null;
    try{
        let tables = await discoverTables();
        console.log(`Discovered ${tables.length} tables from Postgres`);

        // Connect to Doris FE via MySQL protocol to run queries
        dorisConn = await mysql.createConnection({
            host: config.doris.host,
            port: config.doris.mysqlPORT,
            user: config.doris.user,
            password: config.doris.password
        })

        console.log(`Creating JDBC Catalog If not exist`)
        await createJDBCCatalogIfNotExists(dorisConn);
        console.log(`JDBC Catalog Creation Completed...`);

        console.log('Starting Zero ETL migration...');
        await zeroETLForTables(dorisConn, tables);
        console.log('Zero ETL completed');
    } catch(err){
        console.log('Migration Failed: ', err);
        process.exit(1)
    } finally{
        if(dorisConn) await dorisConn.end()
    }
}

main()