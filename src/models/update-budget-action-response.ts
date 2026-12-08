import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type UpdateBudgetActionResponse = {
  accountId: string;
  budgetName: string;
  oldAction: Action;
  newAction: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBudgetActionResponseSchema: Schema<UpdateBudgetActionResponse> =
  s.object<UpdateBudgetActionResponse>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      oldAction: actionSchema,
      newAction: actionSchema,
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        oldAction: "OldAction",
        newAction: "NewAction",
      },
    },
    { additionalProperties: s.json() },
  );
