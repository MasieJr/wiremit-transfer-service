import type { Request, Response } from "express";
import {
  CreateTransferSchema,
  GetTransferSchema,
} from "../schemas/transfer.schema.js";
import {
  findCustomerById,
  findRecipientForCustomerById,
} from "../repositories/customer.repository.js";
import { calculateTransferAmounts } from "../utils/transfer-calculator.js";
import {
  cancelTransferById,
  createNewTransfer,
  getTransferById,
} from "../repositories/transfer.repository.js";

// POST /transfers
export async function createTransfer(
  req: Request,
  res: Response,
): Promise<void> {
  const result = CreateTransferSchema.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({
      message: "invalid tranfer details",
      errors: result.error.issues,
    });
    return;
  }
  const { customerId, recipientId, amount } = result.data;
  try {
    const customer = await findCustomerById(customerId);
    if (customer == null) {
      res.status(404).json({ message: "Customer not found" });
      return;
    }
    const recipient = await findRecipientForCustomerById(
      recipientId,
      customerId,
    );
    if (recipient == null) {
      res
        .status(404)
        .json({ message: "Recipient not found for this customer" });
      return;
    }
    const values = calculateTransferAmounts(amount);
    const results = await createNewTransfer(
      customerId,
      recipientId,
      values.amount,
      values.fee,
      values.total,
    );
    res.status(201).json({ data: results });
  } catch (error) {
    console.error("Failed to create transfer:", error);
    res.status(500).json({
      message: "Failed to create transfer",
    });
  }
}

export async function getTransfer(req: Request, res: Response): Promise<void> {
  const result = GetTransferSchema.safeParse({
    transferId: Number(req.params.id),
  });
  if (!result.success) {
    res
      .status(400)
      .json({ message: "Invalid transfer Id", errors: result.error.issues });
    return;
  }
  const { transferId } = result.data;
  try {
    const transfer = await getTransferById(transferId);
    if (transfer == null) {
      res.status(404).json({
        message: "Transfer not found",
      });
      return;
    }
    res.status(200).json({
      data: transfer,
    });
  } catch (error) {
    console.error("Failed to get transfer:", error);
    res.status(500).json({ message: "Failed to fetch transfer" });
  }
}

export async function cancelTransfer(
  req: Request,
  res: Response,
): Promise<void> {
  const result = GetTransferSchema.safeParse({
    transferId: Number(req.params.id),
  });
  if (!result.success) {
    res
      .status(400)
      .json({ message: "Invalid transfer Id", errors: result.error.issues });
    return;
  }
  const { transferId } = result.data;
  try {
    const transfer = await cancelTransferById(transferId);
    if (transfer == null) {
      const transferById = await getTransferById(transferId);
      if (transferById == null) {
        res.status(404).json({ message: "Transfer not found" });
      } else if (transferById.status !== "PENDING") {
        res.status(409).json({ message: "Transfer is not PENDING" });
      }
      return;
    }
    res.status(200).json({ data: transfer });
  } catch (error) {
    console.error("Failed to cancel transfer:", error);
    res.status(500).json({
      message: "Failed to cancel transfer",
    });
  }
}
