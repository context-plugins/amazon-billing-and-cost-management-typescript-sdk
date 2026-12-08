import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionAbsentSchema, type MatchOptionAbsent } from "./match-option-absent.js";

export type BudgetsTagValuesAwsCostExplorerServiceOperationsApi = {
  /** The key for the tag. */
  key?: string;
  /** The specific value of the tag. */
  values?: string[];
  /** The match options that you can use to filter your results. */
  matchOptions?: MatchOptionAbsent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetsTagValuesAwsCostExplorerServiceOperationsApiSchema: Schema<BudgetsTagValuesAwsCostExplorerServiceOperationsApi> =
  s.object<BudgetsTagValuesAwsCostExplorerServiceOperationsApi>(
    {
      key: s.optional(s.string()),
      values: s.optional(s.array(s.string())),
      matchOptions: s.optional(s.array(s.lazy(() => matchOptionAbsentSchema))),
      _keysMap: {
        key: "Key",
        values: "Values",
        matchOptions: "MatchOptions",
      },
    },
    { additionalProperties: s.json() },
  );
