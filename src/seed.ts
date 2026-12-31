import { pool } from "./db";
import { animals } from "./data";

async function seed() {
  const check = await pool.query("SELECT COUNT(*) FROM animals");
  if (Number(check.rows[0].count) > 0) {
    console.log("The table already has animals");
    await pool.end();
    return;
  }

  for (const a of animals) {
    await pool.query(
      `INSERT INTO animals
        (type, name, mohafazat, city, description, urgency,
         seen_by_vet, money_needed, date_found, last_updated, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [a.type, a.name, a.mohafazat, a.city, a.description, a.urgency,
       a.seenByVet, a.moneyNeeded, a.dateFound, a.lastUpdated, a.status]
    );
  }

  console.log(`Added ${animals.length} animals`);
  await pool.end();
}

seed();