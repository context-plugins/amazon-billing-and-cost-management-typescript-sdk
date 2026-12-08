import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBudgetActionRequest = {
  accountId: string;
  budgetName: string;
  /** A system-generated universally unique identifier (UUID) for the action. */
  actionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBudgetActionRequestSchema: Schema<DeleteBudgetActionRequest> =
  s.object<DeleteBudgetActionRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      actionId: s.string(),
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        actionId: "ActionId",
      },
    },
    { additionalProperties: s.json() },
  );
