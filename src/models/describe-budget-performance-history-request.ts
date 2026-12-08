import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timePeriodSchema, type TimePeriod } from "./time-period.js";

export type DescribeBudgetPerformanceHistoryRequest = {
  accountId: string;
  budgetName: string;
  timePeriod?: TimePeriod;
  maxResults?: number;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetPerformanceHistoryRequestSchema: Schema<DescribeBudgetPerformanceHistoryRequest> =
  s.object<DescribeBudgetPerformanceHistoryRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      timePeriod: s.optional(s.lazy(() => timePeriodSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        timePeriod: "TimePeriod",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
