import app from "./app.js";
import { pool } from "./config/database.js";

const PORT = Number(process.env.PORT ?? 3000);

const server = app.listen(PORT, () => {
  console.log(`Wiremit API running on http://localhost:${PORT}`);
});

async function shutdown(): Promise<void> {
  console.log("Shutting down server...");

  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
