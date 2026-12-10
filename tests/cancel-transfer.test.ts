import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

import app from "../src/app.js";
import {
  cancelTransferById,
  getTransferById,
} from "../src/repositories/transfer.repository.js";

vi.mock("../src/repositories/transfer.repository.js", () => ({
  cancelTransferById: vi.fn(),
  getTransferById: vi.fn(),
}));

const mockedCancelTransfer = vi.mocked(cancelTransferById);
const mockedGetTransfer = vi.mocked(getTransferById);

describe("PATCH /transfers/:id/cancel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("should update the transfer to cancelled", async () => {
    mockedCancelTransfer.mockResolvedValue({
      id: 1,
      customer_id: 1,
      recipient_id: 2,
      amount: "100.00",
      fee: "3.00",
      total: "103.00",
      status: "CANCELLED",
    } as never);
    const response = await request(app).patch("/transfers/1/cancel");
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(1);
    expect(response.body.data.status).toBe("CANCELLED");
    expect(mockedCancelTransfer).toHaveBeenCalledWith(1);
    expect(mockedGetTransfer).not.toHaveBeenCalled();
  });
  it("should return 404 when transfer does not exist ", async () => {
    mockedCancelTransfer.mockResolvedValue(null as never);
    mockedGetTransfer.mockResolvedValue(null as never);
    const response = await request(app).patch("/transfers/9999/cancel");
    expect(response.status).toBe(404);
    expect(mockedCancelTransfer).toHaveBeenCalledWith(9999);
    expect(mockedGetTransfer).toHaveBeenCalledWith(9999);
  });
  it("should return 409 when transfer is not PENDING ", async () => {
    mockedCancelTransfer.mockResolvedValue(null as never);
    mockedGetTransfer.mockResolvedValue({
      id: 1,
      customer_id: 1,
      recipient_id: 2,
      amount: "100.00",
      fee: "3.00",
      total: "103.00",
      status: "PAID",
    } as never);
    const response = await request(app).patch("/transfers/1/cancel");
    expect(response.status).toBe(409);
    expect(mockedCancelTransfer).toHaveBeenCalledWith(1);
    expect(mockedGetTransfer).toHaveBeenCalledWith(1);
  });
  it("should return 400 when transfer id is incorect", async () => {
    const response = await request(app).patch("/transfers/ds/cancel");
    expect(response.status).toBe(400);
    expect(mockedCancelTransfer).not.toHaveBeenCalled();
    expect(mockedGetTransfer).not.toHaveBeenCalled();
  });
});
