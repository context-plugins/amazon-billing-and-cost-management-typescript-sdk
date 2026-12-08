import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetSchema, type Budget } from "./budget.js";

export type DescribeBudgetsResponse = {
  /** A list of budgets. */
  budgets?: Budget[];
  /**
   * The pagination token in the service response that indicates the next set of results that you
   * can retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetsResponseSchema: Schema<DescribeBudgetsResponse> =
  s.object<DescribeBudgetsResponse>(
    {
      budgets: s.optional(s.array(s.lazy(() => budgetSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        budgets: "Budgets",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
