import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeBudgetsRequest = {
  /** The accountId that is associated with the budgets that you want to describe. */
  accountId: string;
  /**
   * An integer that represents how many budgets a paginated response contains. The default is 100.
   */
  maxResults?: number;
  /**
   * The pagination token that you include in your request to indicate the next set of results that
   * you want to retrieve.
   */
  nextToken?: string;
  /**
   * Specifies whether the response includes the filter expression associated with the budgets. By
   * showing the filter expression, you can see detailed filtering logic applied to the budgets,
   * such as Amazon Web Services services or tags that are being tracked.
   */
  showFilterExpression?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetsRequestSchema: Schema<DescribeBudgetsRequest> = s.object<DescribeBudgetsRequest>(
  {
    accountId: s.string(),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    showFilterExpression: s.optional(s.boolean()),
    _keysMap: {
      accountId: "AccountId",
      maxResults: "MaxResults",
      nextToken: "NextToken",
      showFilterExpression: "ShowFilterExpression",
    },
  },
  { additionalProperties: s.json() },
);
