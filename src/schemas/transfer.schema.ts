import { z } from "zod";

export const CreateTransferSchema = z.object({
  customerId: z.number().int().positive(),
  recipientId: z.number().int().positive(),
  amount: z.number().min(10).max(1000).multipleOf(0.01), // reject amounts less than 10 and greater than 1000
});

export const GetTransferSchema = z.object({
  transferId: z.number().int().positive(),
});

export type CreateTransferInput = z.infer<typeof CreateTransferSchema>;
export type GetTransferInput = z.infer<typeof GetTransferSchema>;
