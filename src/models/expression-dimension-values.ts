import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyAwsCostExplorerServiceBudgetsApiSchema,
  type KeyAwsCostExplorerServiceBudgetsApi,
} from "./key-aws-cost-explorer-service-budgets-api.js";
import { matchOptionSchema, type MatchOption } from "./match-option.js";

export type ExpressionDimensionValues = {
  /** The name of the dimension that you want to filter on. */
  key: KeyAwsCostExplorerServiceBudgetsApi;
  /**
   * The metadata values you can specify to filter upon, so that the results all match at least one
   * of the specified values.
   */
  values: string[];
  /**
   * The match options that you can use to filter your results. You can specify only one of these
   * values in the array.
   */
  matchOptions?: MatchOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressionDimensionValuesSchema: Schema<ExpressionDimensionValues> =
  s.object<ExpressionDimensionValues>(
    {
      key: keyAwsCostExplorerServiceBudgetsApiSchema,
      values: s.array(s.string()),
      matchOptions: s.optional(s.array(s.lazy(() => matchOptionSchema))),
      _keysMap: {
        key: "Key",
        values: "Values",
        matchOptions: "MatchOptions",
      },
    },
    { additionalProperties: s.json() },
  );
