import express from "express";
import { checkDatabaseConnection } from "./config/database.js";

const app = express();

app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await checkDatabaseConnection();

    res.status(200).json({
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    console.error("Health check failed:", error);

    res.status(503).json({
      status: "error",
      database: "unavailable",
    });
  }
});

export default app;
