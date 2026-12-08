import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPricingRulesFilter = {
  /**
   * A list containing the pricing rule Amazon Resource Names (ARNs) to include in the API response.
   */
  arns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingRulesFilterSchema: Schema<ListPricingRulesFilter> = s.object<ListPricingRulesFilter>(
  {
    arns: s.optional(s.array(s.string())),
    _keysMap: {
      arns: "Arns",
    },
  },
  { additionalProperties: s.json() },
);
