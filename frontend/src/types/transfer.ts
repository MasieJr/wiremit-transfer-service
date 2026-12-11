export type TransferStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED";

export interface Transfer {
  id: string;
  customer_id: string;
  recipient_id: string;
  amount: string;
  fee: string;
  total: string;
  status: TransferStatus;
  created_at: string;
}

export interface TransfersResponse {
  data: Transfer[];
}
