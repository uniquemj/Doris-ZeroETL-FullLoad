import { Client } from "pg";
import { config } from "../config";

export const discoverTables = async():Promise<{name: string; schema: string;}[]> => {
    const client = new Client(config.postgres);
    await client.connect();
    const res = await client.query(`
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema='public'
    `)
    await client.end();
    return res.rows.map(r => ({name: r.table_name, schema: 'public'}))
}