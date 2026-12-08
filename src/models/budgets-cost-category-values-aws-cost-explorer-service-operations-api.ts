import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionAbsentSchema, type MatchOptionAbsent } from "./match-option-absent.js";

export type BudgetsCostCategoryValuesAwsCostExplorerServiceOperationsApi = {
  /** The unique name of the cost category. */
  key?: string;
  /** The specific value of the cost category. */
  values?: string[];
  /** The match options that you can use to filter your results. */
  matchOptions?: MatchOptionAbsent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetsCostCategoryValuesAwsCostExplorerServiceOperationsApiSchema: Schema<BudgetsCostCategoryValuesAwsCostExplorerServiceOperationsApi> =
  s.object<BudgetsCostCategoryValuesAwsCostExplorerServiceOperationsApi>(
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
