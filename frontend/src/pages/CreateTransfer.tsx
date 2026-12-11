import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import { apiRequest } from "../services/api";
import type { Transfer } from "../types/transfer";

export default function CreateTransfer() {
  const navigate = useNavigate();

  const [customerId, setCustomerId] = useState("1");
  const [recipientId, setRecipientId] = useState("");
  const [amount, setAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const amountInCents = Math.round(Number(amount) * 100);
  const feeInCents = Math.max(200, Math.round(amountInCents * 0.03));
  const totalInCents = amountInCents + feeInCents;

  const isValidAmount =
    amount !== "" &&
    Number.isFinite(Number(amount)) &&
    amountInCents >= 1000 &&
    amountInCents <= 100000 &&
    Number(amount) * 100 === amountInCents;

  function formatMoney(cents: number) {
    return `$${(cents / 100).toFixed(2)}`;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!isValidAmount) {
      setError(
        "Enter an amount between $10.00 and $1,000.00 with up to two decimal places.",
      );
      return;
    }

    if (!/^[1-9]\d*$/.test(customerId) || !/^[1-9]\d*$/.test(recipientId)) {
      setError("Enter valid customer and recipient IDs.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await apiRequest<{ data: Transfer }>("/transfers", {
        method: "POST",
        body: JSON.stringify({
          customerId: Number(customerId),
          recipientId: Number(recipientId),
          amount: amountInCents / 100,
        }),
      });

      navigate(`/transfers/${response.data.id}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to create transfer.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to transfers
        </Link>

        <h1 className="mt-4 text-2xl font-semibold text-slate-900">
          Create a transfer
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Enter the customer, recipient and amount to initiate a transfer.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Customer ID
          </label>
          <input
            type="number"
            min="1"
            step="1"
            required
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Recipient ID
          </label>
          <input
            type="number"
            min="1"
            step="1"
            required
            value={recipientId}
            onChange={(e) => setRecipientId(e.target.value)}
            placeholder="e.g. 1"
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <p className="mt-1 text-xs text-slate-500">
            The recipient must belong to the selected customer.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Transfer amount (USD)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              $
            </span>
            <input
              type="number"
              min="10"
              max="1000"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="100.00"
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-8 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Minimum $10.00 · Maximum $1,000.00
          </p>
        </div>

        <div className="space-y-3 rounded-lg bg-slate-50 p-4">
          <h2 className="font-medium text-slate-900">Transfer summary</h2>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Transfer amount</span>
            <span>{isValidAmount ? formatMoney(amountInCents) : "$0.00"}</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">
              Transfer fee (3%, minimum $2)
            </span>
            <span>{isValidAmount ? formatMoney(feeInCents) : "$0.00"}</span>
          </div>

          <div className="flex justify-between border-t border-slate-200 pt-3 font-semibold">
            <span>Total</span>
            <span className="text-lg">
              {isValidAmount ? formatMoney(totalInCents) : "$0.00"}
            </span>
          </div>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={17} />
          {submitting ? "Creating transfer..." : "Create transfer"}
        </button>
      </form>
    </div>
  );
}
