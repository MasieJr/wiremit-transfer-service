import { z } from "zod";

export const CustomerTransferSchema = z.object({
  customerId: z.number().int().positive(),
  status: z.enum(["PENDING", "PAID", "FAILED", "CANCELLED"]).optional(),
});

export type CustomerTransferInput = z.infer<typeof CustomerTransferSchema>;
