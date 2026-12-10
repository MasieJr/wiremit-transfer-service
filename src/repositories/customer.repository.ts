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
    const { rows } = await pool.query(sqlQuery, values);
    return rows;
  } catch (err) {
    console.error("Database query failed:", err);
    throw err;
  }
}

export async function findCustomerById(customerId: number) {
  const sqlQuery = `
  SELECT id, full_name, email
  FROM customers
  WHERE id = $1;
  `;
  const values = [customerId];
  try {
    const { rows } = await pool.query(sqlQuery, values);
    return rows[0] ?? null;
  } catch (err) {
    console.error(err);
    throw err;
  }
}

export async function findRecipientForCustomerById(
  recipientId: number,
  customerId: number,
) {
  const sqlQuery = `
  SELECT id, customer_id, full_name, account_number
  FROM recipients
  WHERE id = $1
  AND customer_id = $2;
  `;
  const values = [recipientId, customerId];
  try {
    const { rows } = await pool.query(sqlQuery, values);
    return rows[0] ?? null;
  } catch (err) {
    console.error(err);
    throw err;
  }
}
