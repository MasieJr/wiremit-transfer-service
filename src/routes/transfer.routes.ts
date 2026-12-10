import { Router } from "express";

import {
  createTransfer,
  getTransfer,
} from "../controllers/transfer.controller.js";

const router = Router();

// Create transfer
router.post("/", createTransfer);

//Get transfer by id
router.get("/:id", getTransfer);

export default router;
