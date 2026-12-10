import { Router } from "express";

import {
  cancelTransfer,
  createTransfer,
  getTransfer,
} from "../controllers/transfer.controller.js";

const router = Router();

// Create transfer
router.post("/", createTransfer);

//Get transfer by id
router.get("/:id", getTransfer);

// Cancel transfer
router.patch("/:id/cancel", cancelTransfer);

export default router;
