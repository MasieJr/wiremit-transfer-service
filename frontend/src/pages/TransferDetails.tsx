import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { apiRequest } from "../services/api";
import type { Transfer } from "../types/transfer";

export default function TransferDetails() {
  const { id } = useParams<{ id: string }>();

  const [transfer, setTransfer] = useState<Transfer | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchTransfer() {
      if (!id) {
        setError("Invalid transfer ID.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await apiRequest<{ data: Transfer }>(
          `/transfers/${id}`,
        );

        setTransfer(response.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load transfer.",
        );
      } finally {
        setLoading(false);
      }
    }

    void fetchTransfer();
  }, [id]);

  async function handleCancel() {
    if (!id || !transfer || transfer.status !== "PENDING") {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to cancel this transfer?",
    );

    if (!confirmed) return;

    try {
      setCancelling(true);
      setCancelError("");

      const response = await apiRequest<{ data: Transfer }>(
        `/transfers/${id}/cancel`,
        { method: "PATCH" },
      );

      setTransfer(response.data);
    } catch (err) {
      setCancelError(
        err instanceof Error ? err.message : "Failed to cancel transfer.",
      );
    } finally {
      setCancelling(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-500">
        <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
        Loading transfer...
      </div>
    );
  }

  if (error || !transfer) {
    return (
      <div className="space-y-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to transfers
        </Link>

        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
          {error || "Transfer not found."}
        </div>
      </div>
    );
  }

  const statusStyles: Record<Transfer["status"], string> = {
    PENDING: "text-orange-500",
    PAID: "text-emerald-500",
    FAILED: "text-red-500",
    CANCELLED: "text-slate-600",
  };

  const formattedDate = new Date(transfer.created_at).toLocaleString();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to transfers
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">Transfer details</p>
            <h1 className="text-2xl font-semibold text-slate-900">
              Transfer #{transfer.id}
            </h1>
          </div>

          <span
            className={`text-sm font-medium ${statusStyles[transfer.status]}`}
          >
            {transfer.status}
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 font-semibold text-slate-900">
          Transaction summary
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Customer ID</p>
            <p className="mt-1 font-medium">{transfer.customer_id}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Recipient ID</p>
            <p className="mt-1 font-medium">{transfer.recipient_id}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Amount</p>
            <p className="mt-1 text-lg font-semibold">${transfer.amount}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Transfer fee</p>
            <p className="mt-1 text-lg font-semibold">${transfer.fee}</p>
          </div>

          <div className="sm:col-span-2 border-t border-slate-100 pt-5">
            <p className="text-sm text-slate-500">Total</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              ${transfer.total}
            </p>
          </div>

          <div className="sm:col-span-2">
            <p className="text-sm text-slate-500">Created at</p>
            <p className="mt-1 font-medium">{formattedDate}</p>
          </div>
        </div>
      </div>
      {transfer.status === "PENDING" && (
        <div className="space-y-3">
          {cancelError && <p className="text-sm text-red-600">{cancelError}</p>}

          <button
            onClick={handleCancel}
            disabled={cancelling}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {cancelling ? "Cancelling..." : "Cancel transfer"}
          </button>
        </div>
      )}
    </div>
  );
}
