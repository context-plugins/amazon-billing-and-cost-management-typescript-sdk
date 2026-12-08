import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyExpressionDimensionValuesSchema,
  type KeyExpressionDimensionValues,
} from "./key-expression-dimension-values.js";
import { matchOptionAbsentSchema, type MatchOptionAbsent } from "./match-option-absent.js";

export type ExpressionDimensionValuesAwsCostExplorerServiceOperationsApi = {
  /** The name of the dimension that you want to filter on. */
  key: KeyExpressionDimensionValues;
  /**
   * The metadata values you can specify to filter upon, so that the results all match at least one
   * of the specified values.
   */
  values: string[];
  /**
   * The match options that you can use to filter your results. You can specify only one of these
   * values in the array.
   */
  matchOptions?: MatchOptionAbsent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressionDimensionValuesAwsCostExplorerServiceOperationsApiSchema: Schema<ExpressionDimensionValuesAwsCostExplorerServiceOperationsApi> =
  s.object<ExpressionDimensionValuesAwsCostExplorerServiceOperationsApi>(
    {
      key: keyExpressionDimensionValuesSchema,
      values: s.array(s.string()),
      matchOptions: s.optional(s.array(s.lazy(() => matchOptionAbsentSchema))),
      _keysMap: {
        key: "Key",
        values: "Values",
        matchOptions: "MatchOptions",
      },
    },
    { additionalProperties: s.json() },
  );
