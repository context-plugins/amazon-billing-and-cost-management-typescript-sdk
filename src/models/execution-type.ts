import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of execution. */
export const ExecutionType = {
  ApproveBudgetAction: "APPROVE_BUDGET_ACTION",
  RetryBudgetAction: "RETRY_BUDGET_ACTION",
  ReverseBudgetAction: "REVERSE_BUDGET_ACTION",
  ResetBudgetAction: "RESET_BUDGET_ACTION",
} as const;
export type ExecutionType = (typeof ExecutionType)[keyof typeof ExecutionType] | (string & {});

export const executionTypeSchema: EnumSchema<ExecutionType> = s.enumOf<ExecutionType>(ExecutionType);
