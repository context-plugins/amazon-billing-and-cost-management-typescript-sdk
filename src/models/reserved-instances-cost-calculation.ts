import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservedInstancesPricingSchema,
  type ReservedInstancesPricing,
} from "./reserved-instances-pricing.js";

export type ReservedInstancesCostCalculation = {
  pricing?: ReservedInstancesPricing;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedInstancesCostCalculationSchema: Schema<ReservedInstancesCostCalculation> =
  s.object<ReservedInstancesCostCalculation>(
    {
      pricing: s.optional(s.lazy(() => reservedInstancesPricingSchema)),
    },
    { additionalProperties: s.json() },
  );
