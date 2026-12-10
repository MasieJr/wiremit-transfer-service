export interface TransferAmounts {
  amount: string;
  fee: string;
  total: string;
}

export function calculateTransferAmounts(amount: number): TransferAmounts {
  const amountCents = Math.round(amount * 100);
  const feeCents = Math.max(200, Math.round(amountCents * 0.03));
  const totalCents = amountCents + feeCents;
  return {
    amount: (amountCents / 100).toFixed(2),
    fee: (feeCents / 100).toFixed(2),
    total: (totalCents / 100).toFixed(2),
  };
}
