import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, RefreshCw, Eye } from "lucide-react";

import { apiRequest } from "../services/api";
import type {
  Transfer,
  TransfersResponse,
  TransferStatus,
} from "../types/transfer";

const statuses = ["ALL", "PENDING", "PAID", "FAILED", "CANCELLED"];

export default function Transfers() {
  const [customerId, setCustomerId] = useState("1");
  const [status, setStatus] = useState("ALL");
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTransfers = useCallback(async () => {
    if (!customerId.trim() || !/^\d+$/.test(customerId)) {
      setError("Enter a valid customer ID.");
      setTransfers([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const query = status === "ALL" ? "" : `?status=${status}`;

      const response = await apiRequest<TransfersResponse>(
        `/customers/${customerId}/transfers${query}`,
      );

      setTransfers(response.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load transfers.",
      );
      setTransfers([]);
    } finally {
      setLoading(false);
    }
  }, [customerId, status]);

  useEffect(() => {
    void fetchTransfers();
  }, [fetchTransfers]);

  const statusStyle: Record<TransferStatus, string> = {
    PENDING: "text-orange-500",
    PAID: "text-emerald-500",
    FAILED: "text-red-500",
    CANCELLED: "text-slate-600",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Transfers</h2>
          <p className="mt-1 text-slate-500">
            View and manage customer transfers.
          </p>
        </div>

        <Link
          to="/transfers/new"
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
        >
          <Plus size={18} />
          New Transfer
        </Link>
      </div>

      <div className="flex flex-wrap items-end gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Customer ID
          </label>
          <input
            type="number"
            min="1"
            value={customerId}
            onChange={(event) => setCustomerId(event.target.value)}
            className="w-40 rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Status
          </label>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
          >
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item === "ALL" ? "All statuses" : item}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => void fetchTransfers()}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-4 font-medium">Reference</th>
              <th className="px-5 py-4 font-medium">Recipient ID</th>
              <th className="px-5 py-4 font-medium">Amount</th>
              <th className="px-5 py-4 font-medium">Fee</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Date</th>
              <th className="px-5 py-4 font-medium">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-slate-500"
                >
                  Loading transfers...
                </td>
              </tr>
            ) : transfers.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-slate-500"
                >
                  No transfers found.
                </td>
              </tr>
            ) : (
              transfers.map((transfer) => (
                <tr key={transfer.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-slate-900">
                    #{transfer.id}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {transfer.recipient_id}
                  </td>
                  <td className="px-5 py-4 font-medium text-slate-900">
                    ${transfer.amount}
                  </td>
                  <td className="px-5 py-4 text-slate-600">${transfer.fee}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`text-xs font-semibold ${statusStyle[transfer.status]}`}
                    >
                      {transfer.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                    {new Date(transfer.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      to={`/transfers/${transfer.id}`}
                      className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-800"
                    >
                      <Eye size={16} />
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-slate-500">
        Showing {transfers.length} transfer(s).
      </p>
    </div>
  );
}
