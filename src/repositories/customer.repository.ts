import { pool } from "../config/database.js";

// Find all transfers belonging to a customer
export async function findTransfersByCustomerId(
  customerId: number,
  status?: string,
) {
  const values = [];
  let sqlQuery = `
    SELECT * 
    FROM transfers 
    WHERE customer_id = $1
    `;
  values.push(customerId);

  if (status !== undefined || status !== null) {
    sqlQuery += "/n WHERE status = $2";
    values.push(status);
  }

  sqlQuery += "/n ORDER BY created_at DESC;";
  try {
    const results = await pool.query(sqlQuery, values);
    return results.rows;
  } catch (err) {
    console.error("Database query failed:", err);
    throw err;
  }
}
