import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetSchema, type Budget } from "./budget.js";

export type UpdateBudgetRequest = {
  /** The accountId that is associated with the budget that you want to update. */
  accountId: string;
  newBudget: Budget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBudgetRequestSchema: Schema<UpdateBudgetRequest> = s.object<UpdateBudgetRequest>(
  {
    accountId: s.string(),
    newBudget: budgetSchema,
    _keysMap: {
      accountId: "AccountId",
      newBudget: "NewBudget",
    },
  },
  { additionalProperties: s.json() },
);
