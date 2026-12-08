import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  budgetPerformanceHistorySchema,
  type BudgetPerformanceHistory,
} from "./budget-performance-history.js";

export type DescribeBudgetPerformanceHistoryResponse = {
  budgetPerformanceHistory?: BudgetPerformanceHistory;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetPerformanceHistoryResponseSchema: Schema<DescribeBudgetPerformanceHistoryResponse> =
  s.object<DescribeBudgetPerformanceHistoryResponse>(
    {
      budgetPerformanceHistory: s.optional(s.lazy(() => budgetPerformanceHistorySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        budgetPerformanceHistory: "BudgetPerformanceHistory",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
