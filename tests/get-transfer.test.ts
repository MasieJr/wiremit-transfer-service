import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

import app from "../src/app.js";
import { getTransferById } from "../src/repositories/transfer.repository.js";

vi.mock("../src/repositories/transfer.repository.js", () => ({
  getTransferById: vi.fn(),
}));

const mockedGetTransferById = vi.mocked(getTransferById);

describe("GET /transfers/:id", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("should return a transfer successfully", async () => {
    mockedGetTransferById.mockResolvedValue({
      id: 1,
      customer_id: 1,
      recipient_id: 2,
      amount: "100.00",
      fee: "3.00",
      total: "103.00",
      status: "PENDING",
    } as never);
    const response = await request(app).get("/transfers/1");
    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(1);
    expect(response.body.data.amount).toBe("100.00");
    expect(response.body.data.fee).toBe("3.00");
    expect(response.body.data.total).toBe("103.00");

    expect(mockedGetTransferById).toHaveBeenCalledWith(1);
  });

  it("should return 404 when transfer does not exist", async () => {
    mockedGetTransferById.mockResolvedValue(null as never);
    const response = await request(app).get("/transfers/9999");
    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Transfer not found");
    expect(mockedGetTransferById).toHaveBeenCalledWith(9999);
  });

  it("should reject an invalid transfer ID", async () => {
    const response = await request(app).get("/transfers/abc");
    expect(response.status).toBe(400);
    expect(mockedGetTransferById).not.toHaveBeenCalled();
  });
});
