import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPricingPlansFilter = {
  /** A list of pricing plan Amazon Resource Names (ARNs) to retrieve information. */
  arns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPricingPlansFilterSchema: Schema<ListPricingPlansFilter> = s.object<ListPricingPlansFilter>(
  {
    arns: s.optional(s.array(s.string())),
    _keysMap: {
      arns: "Arns",
    },
  },
  { additionalProperties: s.json() },
);
