import { pool } from "./db";

async function createTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS animals (
      id SERIAL PRIMARY KEY,
      type TEXT NOT NULL,
      name TEXT,
      mohafazat TEXT NOT NULL,
      city TEXT NOT NULL,
      description TEXT NOT NULL,
      urgency TEXT NOT NULL,
      seen_by_vet BOOLEAN NOT NULL,
      money_needed INTEGER NOT NULL,
      date_found DATE NOT NULL,
      last_updated DATE NOT NULL,
      status TEXT NOT NULL,
      photo TEXT
    )
  `);
  console.log("Table is ready");
  await pool.end();
}

createTable();