import dotenv from 'dotenv';
dotenv.config()


export const config = {
    postgres: {
        host: process.env.POSTGRES_HOST,
        port: Number(process.env.POSTGRES_PORT),
        database: process.env.POSTGRES_DATABASE,
        user: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        ssl: {
            rejectUnauthorized: false
        }
    },
    doris: {
        host: process.env.DORIS_HOST,
        fePort: Number(process.env.DORIS_FE_PORT),
        mysqlPORT: Number(process.env.DORIS_MYSQL_PORT),
        user: process.env.DORIS_USER,
        password: process.env.DORIS_PASS,
        localDatabase: process.env.DORIS_LOCAL_DATABASE,
        jdbcCatalog: process.env.DORIS_JDBC_CATALOG
    }
}