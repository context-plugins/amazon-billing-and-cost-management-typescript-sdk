import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DimensionValuesWithAttributes = {
  /** The value of a dimension with a specific attribute. */
  value?: string;
  /** The attribute that applies to a specific Dimension. */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionValuesWithAttributesSchema: Schema<DimensionValuesWithAttributes> =
  s.object<DimensionValuesWithAttributes>(
    {
      value: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        value: "Value",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
