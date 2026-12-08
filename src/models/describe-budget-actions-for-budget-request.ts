import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeBudgetActionsForBudgetRequest = {
  accountId: string;
  budgetName: string;
  maxResults?: number;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetActionsForBudgetRequestSchema: Schema<DescribeBudgetActionsForBudgetRequest> =
  s.object<DescribeBudgetActionsForBudgetRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
