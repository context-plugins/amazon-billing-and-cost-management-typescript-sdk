import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionSchema, type MatchOption } from "./match-option.js";

export type CostCategoryValues = {
  key?: string;
  /** The specific value of the cost category. */
  values?: string[];
  /**
   * The match options that you can use to filter your results. MatchOptions is only applicable for
   * actions related to cost category. The default values for MatchOptions is EQUALS and
   * CASE_SENSITIVE.
   */
  matchOptions?: MatchOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costCategoryValuesSchema: Schema<CostCategoryValues> = s.object<CostCategoryValues>(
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
