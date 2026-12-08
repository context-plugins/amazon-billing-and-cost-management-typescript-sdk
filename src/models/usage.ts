import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Usage = {
  /** The usage type. */
  usageType?: string;
  /** The usage amount. */
  usageAmount?: number;
  /** The operation value. */
  operation?: string;
  /** The product code. */
  productCode?: string;
  /** The usage unit. */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageSchema: Schema<Usage> = s.object<Usage>(
  {
    usageType: s.optional(s.string()),
    usageAmount: s.optional(s.float64()),
    operation: s.optional(s.string()),
    productCode: s.optional(s.string()),
    unit: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
