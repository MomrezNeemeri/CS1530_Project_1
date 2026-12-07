import { describe, expect, it } from "vitest";
import { validateMonthlyBudgetInput } from "../convex/expenses";

describe("validateMonthlyBudgetInput", () => {
  it("accepts a positive monthly budget", () => {
    expect(
      validateMonthlyBudgetInput({ month: "2026-12", amountCents: 100000 }),
    ).toEqual({ month: "2026-12", amountCents: 100000 });
  });

  it("rejects a zero or negative budget", () => {
    expect(() =>
      validateMonthlyBudgetInput({ month: "2026-12", amountCents: 0 }),
    ).toThrow("Budget must be a positive number.");
    expect(() =>
      validateMonthlyBudgetInput({ month: "2026-12", amountCents: -100 }),
    ).toThrow("Budget must be a positive number.");
  });

  it("rejects an invalid month", () => {
    expect(() =>
      validateMonthlyBudgetInput({ month: "December", amountCents: 100000 }),
    ).toThrow("Month must be YYYY-MM.");
  });
});
