import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

import app from "../src/app.js";
import { createNewTransfer } from "../src/repositories/transfer.repository.js";
import {
  findCustomerById,
  findRecipientForCustomerById,
} from "../src/repositories/customer.repository.js";

vi.mock("../src/repositories/customer.repository.js", () => ({
  findCustomerById: vi.fn(),
  findRecipientForCustomerById: vi.fn(),
}));

vi.mock("../src/repositories/transfer.repository.js", () => ({
  createNewTransfer: vi.fn(),
}));

const mockedFindCustomer = vi.mocked(findCustomerById);
const mockedFindRecipient = vi.mocked(findRecipientForCustomerById);
const mockedCreateTransfer = vi.mocked(createNewTransfer);

describe("POST /transfers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should create a transfer successfully", async () => {
    mockedFindCustomer.mockResolvedValue({
      id: 1,
    } as never);

    mockedFindRecipient.mockResolvedValue({
      id: 2,
      customer_id: 1,
    } as never);

    mockedCreateTransfer.mockResolvedValue({
      id: 10,
      customer_id: 1,
      recipient_id: 2,
      amount: "100.00",
      fee: "3.00",
      total: "103.00",
      status: "PENDING",
    } as never);

    const response = await request(app).post("/transfers").send({
      customerId: 1,
      recipientId: 2,
      amount: 100,
    });
    expect(response.status).toBe(201);
    expect(response.body.data.status).toBe("PENDING");
    expect(response.body.data.amount).toBe("100.00");
    expect(response.body.data.fee).toBe("3.00");
    expect(response.body.data.total).toBe("103.00");
    expect(mockedCreateTransfer).toHaveBeenCalledTimes(1);
  });
  it("should reject an amount below the minimum", async () => {
    const response = await request(app).post("/transfers").send({
      customerId: 1,
      recipientId: 2,
      amount: 5,
    });
    expect(response.status).toBe(400);
    expect(mockedCreateTransfer).not.toHaveBeenCalled();
  });
  it("should reject an amount above the maximum", async () => {
    const response = await request(app).post("/transfers").send({
      customerId: 1,
      recipientId: 2,
      amount: 1500,
    });
    expect(response.status).toBe(400);
    expect(mockedCreateTransfer).not.toHaveBeenCalled();
  });
  it("should reject a recipient belonging to another customer", async () => {
    mockedFindCustomer.mockResolvedValue({
      id: 1,
    } as never);
    mockedFindRecipient.mockResolvedValue(null);
    const response = await request(app).post("/transfers").send({
      customerId: 1,
      recipientId: 99,
      amount: 100,
    });
    expect(response.status).toBe(404);
    expect(mockedCreateTransfer).not.toHaveBeenCalled();
  });
});
