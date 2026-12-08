import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  keyFreetierDimensionValuesSchema,
  type KeyFreetierDimensionValues,
} from "./key-freetier-dimension-values.js";
import {
  matchOptionFreetierDimensionValuesSchema,
  type MatchOptionFreetierDimensionValues,
} from "./match-option-freetier-dimension-values.js";

export type FreetierDimensionValues = {
  /** The name of the dimension that you want to filter on. */
  key: KeyFreetierDimensionValues;
  /**
   * The metadata values you can specify to filter upon, so that the results all match at least one
   * of the specified values.
   */
  values: string[];
  /**
   * The match options that you can use to filter your results. You can specify only one of these
   * values in the array.
   */
  matchOptions: MatchOptionFreetierDimensionValues[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freetierDimensionValuesSchema: Schema<FreetierDimensionValues> =
  s.object<FreetierDimensionValues>(
    {
      key: keyFreetierDimensionValuesSchema,
      values: s.array(s.string()),
      matchOptions: s.array(s.lazy(() => matchOptionFreetierDimensionValuesSchema)),
      _keysMap: {
        key: "Key",
        values: "Values",
        matchOptions: "MatchOptions",
      },
    },
    { additionalProperties: s.json() },
  );
