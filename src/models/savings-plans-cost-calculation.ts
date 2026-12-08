import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savingsPlansPricingSchema, type SavingsPlansPricing } from "./savings-plans-pricing.js";

export type SavingsPlansCostCalculation = {
  pricing?: SavingsPlansPricing;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansCostCalculationSchema: Schema<SavingsPlansCostCalculation> =
  s.object<SavingsPlansCostCalculation>(
    {
      pricing: s.optional(s.lazy(() => savingsPlansPricingSchema)),
    },
    { additionalProperties: s.json() },
  );
