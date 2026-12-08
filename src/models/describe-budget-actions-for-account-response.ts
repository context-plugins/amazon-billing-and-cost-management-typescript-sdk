import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";

export type DescribeBudgetActionsForAccountResponse = {
  /** A list of the budget action resources information. */
  actions: Action[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetActionsForAccountResponseSchema: Schema<DescribeBudgetActionsForAccountResponse> =
  s.object<DescribeBudgetActionsForAccountResponse>(
    {
      actions: s.array(s.lazy(() => actionSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        actions: "Actions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
