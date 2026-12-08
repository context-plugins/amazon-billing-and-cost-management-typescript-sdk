import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionSchema, type MatchOption } from "./match-option.js";

export type BudgetsCostCategoryValues = {
  /** The unique name of the cost category. */
  key?: string;
  /** The specific value of the cost category. */
  values?: string[];
  /** The match options that you can use to filter your results. */
  matchOptions?: MatchOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetsCostCategoryValuesSchema: Schema<BudgetsCostCategoryValues> =
  s.object<BudgetsCostCategoryValues>(
    {
      key: s.optional(s.string()),
      values: s.optional(s.array(s.string())),
      matchOptions: s.optional(s.array(s.lazy(() => matchOptionSchema))),
      _keysMap: {
        key: "Key",
        values: "Values",
        matchOptions: "MatchOptions",
      },
    },
    { additionalProperties: s.json() },
  );
