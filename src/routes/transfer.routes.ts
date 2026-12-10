import { Router } from "express";

import { createTransfer } from "../controllers/transfer.controller.js";

const router = Router();

// Create transfer
router.post("/", createTransfer);

export default router;
