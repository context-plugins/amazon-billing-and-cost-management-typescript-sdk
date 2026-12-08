import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { freetierDimensionValuesSchema, type FreetierDimensionValues } from "./freetier-dimension-values.js";

export type FreetierExpression = {
  /** Return results that match any of the Expressions that you specified. in the array. */
  or?: FreetierExpression[];
  /** Return results that match all Expressions that you specified in the array. */
  and?: FreetierExpression[];
  not?: FreetierExpression;
  dimensions?: FreetierDimensionValues;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freetierExpressionSchema: Schema<FreetierExpression> = s.object<FreetierExpression>(
  {
    or: s.optional(s.array(s.lazy(() => freetierExpressionSchema))),
    and: s.optional(s.array(s.lazy(() => freetierExpressionSchema))),
    not: s.optional(s.lazy(() => freetierExpressionSchema)),
    dimensions: s.optional(s.lazy(() => freetierDimensionValuesSchema)),
    _keysMap: {
      or: "Or",
      and: "And",
      not: "Not",
      dimensions: "Dimensions",
    },
  },
  { additionalProperties: s.json() },
);
