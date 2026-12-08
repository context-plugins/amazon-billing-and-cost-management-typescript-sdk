import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timePeriodSchema, type TimePeriod } from "./time-period.js";

export type DescribeBudgetActionHistoriesRequest = {
  accountId: string;
  budgetName: string;
  /** A system-generated universally unique identifier (UUID) for the action. */
  actionId: string;
  timePeriod?: TimePeriod;
  maxResults?: number;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetActionHistoriesRequestSchema: Schema<DescribeBudgetActionHistoriesRequest> =
  s.object<DescribeBudgetActionHistoriesRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      actionId: s.string(),
      timePeriod: s.optional(s.lazy(() => timePeriodSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        actionId: "ActionId",
        timePeriod: "TimePeriod",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
