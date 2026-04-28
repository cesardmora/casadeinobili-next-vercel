import fs from "node:fs/promises";
import pg from "pg";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is required.");
  process.exit(1);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.POSTGRES_SSL === "false" ? false : { rejectUnauthorized: false },
});

try {
  const schema = await fs.readFile(new URL("../database/schema/schema.sql", import.meta.url), "utf8");
  await pool.query(schema);
  console.log("Database schema applied.");
} finally {
  await pool.end();
}
