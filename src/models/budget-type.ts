import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether this budget tracks costs, usage, RI utilization, RI coverage, Savings Plans
 * utilization, or Savings Plans coverage.
 */
export const BudgetType = {
  Usage: "USAGE",
  Cost: "COST",
  RiUtilization: "RI_UTILIZATION",
  RiCoverage: "RI_COVERAGE",
  SavingsPlansUtilization: "SAVINGS_PLANS_UTILIZATION",
  SavingsPlansCoverage: "SAVINGS_PLANS_COVERAGE",
} as const;
export type BudgetType = (typeof BudgetType)[keyof typeof BudgetType] | (string & {});

export const budgetTypeSchema: EnumSchema<BudgetType> = s.enumOf<BudgetType>(BudgetType);
