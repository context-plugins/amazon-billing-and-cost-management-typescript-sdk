import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionHistorySchema, type ActionHistory } from "./action-history.js";

export type DescribeBudgetActionHistoriesResponse = {
  /** The historical record of the budget action resource. */
  actionHistories: ActionHistory[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetActionHistoriesResponseSchema: Schema<DescribeBudgetActionHistoriesResponse> =
  s.object<DescribeBudgetActionHistoriesResponse>(
    {
      actionHistories: s.array(s.lazy(() => actionHistorySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        actionHistories: "ActionHistories",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
