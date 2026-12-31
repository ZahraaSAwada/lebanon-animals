import { pool } from "./db";

async function test() {
  const result = await pool.query("SELECT NOW()"); // ask: what time is it?
  console.log(result.rows);
  await pool.end();                                // hang up
}

test();