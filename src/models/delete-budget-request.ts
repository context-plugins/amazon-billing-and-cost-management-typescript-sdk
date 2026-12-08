import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBudgetRequest = {
  /** The accountId that is associated with the budget that you want to delete. */
  accountId: string;
  /** The name of the budget that you want to delete. */
  budgetName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBudgetRequestSchema: Schema<DeleteBudgetRequest> = s.object<DeleteBudgetRequest>(
  {
    accountId: s.string(),
    budgetName: s.string(),
    _keysMap: {
      accountId: "AccountId",
      budgetName: "BudgetName",
    },
  },
  { additionalProperties: s.json() },
);
