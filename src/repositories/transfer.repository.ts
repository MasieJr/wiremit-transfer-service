import { pool } from "../config/database.js";

// Insert a new transfer
export async function createNewTransfer(
  customerId: number,
  recipientId: number,
  amount: string,
  fee: string,
  total: string,
) {
  const sqlQuery = `
    INSERT INTO transfers (customer_id, recipient_id, amount, fee, total)
    VALUES($1,$2,$3,$4,$5)
    RETURNING *;
    `;
  const values = [customerId, recipientId, amount, fee, total];
  try {
    const { rows } = await pool.query(sqlQuery, values);
    return rows[0] ?? null;
  } catch (err) {
    console.error("Database query failed:", err);
    throw err;
  }
}

export async function getTransferById(transferId: number) {
  const sqlQuery = `
  SELECT *
  FROM transfers 
  WHERE id = $1;
  `;
  const values = [transferId];
  try {
    const { rows } = await pool.query(sqlQuery, values);
    return rows[0] ?? null;
  } catch (err) {
    console.error("Database query failed:", err);
    throw err;
  }
}

export async function cancelTransferById(transferId: number) {
  const sqlQuery = `
  UPDATE transfers
  SET status = 'CANCELLED'
  WHERE id = $1
  AND status = 'PENDING'
  RETURNING *;
  `;
  const values = [transferId];
  try {
    const { rows } = await pool.query(sqlQuery, values);
    return rows[0] ?? null;
  } catch (err) {
    console.error("Database query failed:", err);
    throw err;
  }
}
