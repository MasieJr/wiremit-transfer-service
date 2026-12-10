import { describe, expect, it } from "vitest";
import { calculateTransferAmounts } from "../src/utils/transfer-calculator.js";

describe("calculateTransferAmounts", () => {
  it.each([
    [10, "2.00", "12.00"],
    [50, "2.00", "52.00"],
    [66.67, "2.00", "68.67"],
    [100, "3.00", "103.00"],
    [1000, "30.00", "1030.00"],
  ])("calculates the fee for $%s", (amount, expectedFee, expectedTotal) => {
    const result = calculateTransferAmounts(amount);
    expect(result.fee).toBe(expectedFee);
    expect(result.total).toBe(expectedTotal);
  });
});
