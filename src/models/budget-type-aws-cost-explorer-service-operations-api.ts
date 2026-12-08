import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BudgetTypeAwsCostExplorerServiceOperationsApi = {
  Usage: "USAGE",
  Cost: "COST",
  RiUtilization: "RI_UTILIZATION",
  RiCoverage: "RI_COVERAGE",
  SavingsPlansUtilization: "SAVINGS_PLANS_UTILIZATION",
  SavingsPlansCoverage: "SAVINGS_PLANS_COVERAGE",
} as const;
export type BudgetTypeAwsCostExplorerServiceOperationsApi =
  | (typeof BudgetTypeAwsCostExplorerServiceOperationsApi)[keyof typeof BudgetTypeAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const budgetTypeAwsCostExplorerServiceOperationsApiSchema: EnumSchema<BudgetTypeAwsCostExplorerServiceOperationsApi> =
  s.enumOf<BudgetTypeAwsCostExplorerServiceOperationsApi>(BudgetTypeAwsCostExplorerServiceOperationsApi);
