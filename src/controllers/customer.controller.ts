import type { Request, Response } from "express";
import { CustomerTransferSchema } from "../schemas/customer.schema.js";
import { findTransfersByCustomerId } from "../repositories/customer.repository.js";

// GET /customers/:id/transfers
export async function getCustomerTransfers(
  req: Request,
  res: Response,
): Promise<void> {
  const result = CustomerTransferSchema.safeParse({
    customerId: Number(req.params.id),
    status: req.query.status,
  });
  if (!result.success) {
    res.status(400).json({
      message: "Invalid customer details",
      errors: result.error.issues,
    });
    return;
  }
  const { customerId, status } = result.data;
  try {
    const results = await findTransfersByCustomerId(customerId, status);
    res.status(200).json({ data: results });
  } catch (err) {
    console.error("Failed to fetch customer transfers:", err);
    res.status(500).json({
      message: "Database Error",
    });
  }
}
