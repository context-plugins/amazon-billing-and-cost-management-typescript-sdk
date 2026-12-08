import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeBudgetNotificationsForAccountRequest = {
  accountId: string;
  /**
   * An integer that represents how many budgets a paginated response contains. The default is 50.
   */
  maxResults?: number;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetNotificationsForAccountRequestSchema: Schema<DescribeBudgetNotificationsForAccountRequest> =
  s.object<DescribeBudgetNotificationsForAccountRequest>(
    {
      accountId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
