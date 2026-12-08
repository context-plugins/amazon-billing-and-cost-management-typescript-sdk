import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionTypeSchema, type ExecutionType } from "./execution-type.js";

export type ExecuteBudgetActionResponse = {
  accountId: string;
  budgetName: string;
  /** A system-generated universally unique identifier (UUID) for the action. */
  actionId: string;
  /** The type of execution. */
  executionType: ExecutionType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executeBudgetActionResponseSchema: Schema<ExecuteBudgetActionResponse> =
  s.object<ExecuteBudgetActionResponse>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      actionId: s.string(),
      executionType: executionTypeSchema,
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        actionId: "ActionId",
        executionType: "ExecutionType",
      },
    },
    { additionalProperties: s.json() },
  );
