import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionSchema, type MatchOption } from "./match-option.js";

export type ProductAttributeValues = {
  /**
   * The name of the product attribute, such as model. The keys that are available depend on the
   * service. For the keys of each supported service, see ProductAttributeValues . Keys are
   * case-sensitive. A key that doesn't exist doesn't return an error: EQUALS matches no costs, and
   * ABSENT matches all costs of supported services.
   */
  key: string;
  /**
   * The specific values of the product attribute, such as Claude Sonnet 5 for the model key. Values
   * are matched exactly, including case. To list the values of a key, use GetDimensionValues with
   * Dimension set to PRODUCT_ATTRIBUTE and DimensionKey set to the key. To match costs that have no
   * value for the key, set MatchOptions to ABSENT and omit Values. Otherwise, Values is required.
   */
  values?: string[];
  /**
   * The match options that you can use to filter your results. Valid values: EQUALS - Matches the
   * values that you specify. ABSENT - Matches costs that have no value for the key. Omit Values.
   * CASE_SENSITIVE - Use only with EQUALS. Values are always matched case-sensitively. Default
   * values are EQUALS and CASE_SENSITIVE.
   */
  matchOptions?: MatchOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productAttributeValuesSchema: Schema<ProductAttributeValues> = s.object<ProductAttributeValues>(
  {
    key: s.string(),
    values: s.optional(s.array(s.string())),
    matchOptions: s.optional(s.array(s.lazy(() => matchOptionSchema))),
    _keysMap: {
      key: "Key",
      values: "Values",
      matchOptions: "MatchOptions",
    },
  },
  { additionalProperties: s.json() },
);
