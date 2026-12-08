import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionSchema, type MatchOption } from "./match-option.js";

export type BcmDashboardsCostCategoryValues = {
  /** The key of the cost category to filter on. */
  key?: string;
  /** The values to match for the specified cost category key. */
  values?: string[];
  /**
   * The match options for cost category values, such as EQUALS, CONTAINS, STARTS_WITH, or
   * ENDS_WITH.
   */
  matchOptions?: MatchOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsCostCategoryValuesSchema: Schema<BcmDashboardsCostCategoryValues> =
  s.object<BcmDashboardsCostCategoryValues>(
    {
      key: s.optional(s.string()),
      values: s.optional(s.array(s.string())),
      matchOptions: s.optional(s.array(s.lazy(() => matchOptionSchema))),
    },
    { additionalProperties: s.json() },
  );
