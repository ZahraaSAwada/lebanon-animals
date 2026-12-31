import "dotenv/config";      // read .env first
import { Pool } from "pg";   // bring Pool from pg

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL, // the address from .env
});