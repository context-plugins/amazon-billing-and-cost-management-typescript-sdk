import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type DescribeBudgetActionResponse = {
  accountId: string;
  budgetName: string;
  action: Action;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetActionResponseSchema: Schema<DescribeBudgetActionResponse> =
  s.object<DescribeBudgetActionResponse>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      action: actionSchema,
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        action: "Action",
      },
    },
    { additionalProperties: s.json() },
  );
