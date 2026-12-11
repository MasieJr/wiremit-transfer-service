import express from "express";
import cors from "cors";
import { checkDatabaseConnection } from "./config/database.js";
import CustomerRoutes from "./routes/customer.routes.js";
import TransferRoutes from "./routes/transfer.routes.js";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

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

//Customer route
app.use("/customers", CustomerRoutes);

// Transfer routes
app.use("/transfers", TransferRoutes);
export default app;
