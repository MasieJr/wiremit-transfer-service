import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

import app from "../src/app.js";
import { findTransfersByCustomerId } from "../src/repositories/customer.repository.js";

// Mock the repository
vi.mock("../src/repositories/customer.repository.js", () => ({
  findTransfersByCustomerId: vi.fn(),
}));

const mockedFindTransfers = vi.mocked(findTransfersByCustomerId);

describe("GET /customers/:id/transfers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return customer transfers successfully", async () => {
    // Arrange: Define what the repository should return
    mockedFindTransfers.mockResolvedValue([
      {
        id: 1,
        customer_id: 1,
        recipient_id: 2,
        amount: "100.00",
        fee: "3.00",
        total: "103.00",
        status: "PENDING",
      },
    ] as never);

    // Act: Make the HTTP request
    const response = await request(app).get("/customers/1/transfers");

    // Assert: Check the response
    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].status).toBe("PENDING");
    expect(mockedFindTransfers).toHaveBeenCalledWith(1, undefined);
  });

  it("should reject an invalid status", async () => {
    const response = await request(app).get(
      "/customers/1/transfers?status=INVALID",
    );
    expect(response.status).toBe(400);
    // Repository should not be called for invalid input
    expect(mockedFindTransfers).not.toHaveBeenCalled();
  });

  it("should reject an invalid customer ID", async () => {
    const response = await request(app).get("/customers/abc/transfers");
    expect(response.status).toBe(400);
    expect(mockedFindTransfers).not.toHaveBeenCalled();
  });
});
