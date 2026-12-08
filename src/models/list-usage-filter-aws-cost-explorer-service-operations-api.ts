import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionStartswithSchema, type MatchOptionStartswith } from "./match-option-startswith.js";
import { nameListUsageFilterSchema, type NameListUsageFilter } from "./name-list-usage-filter.js";

export type ListUsageFilterAwsCostExplorerServiceOperationsApi = {
  /** The name of the filter attribute. */
  name: NameListUsageFilter;
  /** The values to filter by. */
  values: string[];
  /** The match option for the filter (e.g., equals, contains). */
  matchOption?: MatchOptionStartswith;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsageFilterAwsCostExplorerServiceOperationsApiSchema: Schema<ListUsageFilterAwsCostExplorerServiceOperationsApi> =
  s.object<ListUsageFilterAwsCostExplorerServiceOperationsApi>(
    {
      name: nameListUsageFilterSchema,
      values: s.array(s.string()),
      matchOption: s.optional(s.lazy(() => matchOptionStartswithSchema)),
    },
    { additionalProperties: s.json() },
  );
