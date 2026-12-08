import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionSchema, type MatchOption } from "./match-option.js";

export type BcmDashboardsTagValues = {
  /** The key of the tag to filter on. */
  key?: string;
  /** The values to match for the specified tag key. */
  values?: string[];
  /** The match options for tag values, such as EQUALS, CONTAINS, STARTS_WITH, or ENDS_WITH. */
  matchOptions?: MatchOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bcmDashboardsTagValuesSchema: Schema<BcmDashboardsTagValues> = s.object<BcmDashboardsTagValues>(
  {
    key: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    matchOptions: s.optional(s.array(s.lazy(() => matchOptionSchema))),
  },
  { additionalProperties: s.json() },
);
