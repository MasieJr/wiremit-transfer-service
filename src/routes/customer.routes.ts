import { Router } from "express";
import { getCustomerTransfers } from "../controllers/customer.controller.js";

const router = Router();

// Get customer's transfers
router.get("/:id/transfers", getCustomerTransfers);
export default router;
