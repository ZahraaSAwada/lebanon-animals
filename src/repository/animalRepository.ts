import { pool } from "../db";
import type { Animal } from "../models/Animal";

export async function getAllAnimals(): Promise<Animal[]> {
  const result = await pool.query(`
    SELECT type, name, mohafazat, city, description, urgency, status,
      seen_by_vet AS "seenByVet",
      money_needed AS "moneyNeeded",
      to_char(date_found, 'YYYY-MM-DD') AS "dateFound",
      to_char(last_updated, 'YYYY-MM-DD') AS "lastUpdated"
    FROM animals
    ORDER BY id
  `);
  return result.rows;
}