import "dotenv/config";
import { Pool } from "pg";
import process from "node:process";

function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const pool = new Pool({
  host: getRequiredEnv("DB_HOST"),
  port: Number(getRequiredEnv("DB_PORT")),
  database: getRequiredEnv("DB_NAME"),
  user: getRequiredEnv("DB_USER"),
  password: getRequiredEnv("DB_PASSWORD"),
  max: 10,
  connectionTimeoutMillis: 5000,
});

export async function checkDatabaseConnection(): Promise<void> {
  await pool.query("SELECT 1");
}
