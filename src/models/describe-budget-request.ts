import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeBudgetRequest = {
  /** The accountId that is associated with the budget that you want a description of. */
  accountId: string;
  /** The name of the budget that you want a description of. */
  budgetName: string;
  /**
   * Specifies whether the response includes the filter expression associated with the budget. By
   * showing the filter expression, you can see detailed filtering logic applied to the budget, such
   * as Amazon Web Services services or tags that are being tracked.
   */
  showFilterExpression?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetRequestSchema: Schema<DescribeBudgetRequest> = s.object<DescribeBudgetRequest>(
  {
    accountId: s.string(),
    budgetName: s.string(),
    showFilterExpression: s.optional(s.boolean()),
    _keysMap: {
      accountId: "AccountId",
      budgetName: "BudgetName",
      showFilterExpression: "ShowFilterExpression",
    },
  },
  { additionalProperties: s.json() },
);
