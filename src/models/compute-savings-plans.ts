import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computeSavingsPlansConfigurationSchema,
  type ComputeSavingsPlansConfiguration,
} from "./compute-savings-plans-configuration.js";
import {
  savingsPlansCostCalculationSchema,
  type SavingsPlansCostCalculation,
} from "./savings-plans-cost-calculation.js";

export type ComputeSavingsPlans = {
  configuration?: ComputeSavingsPlansConfiguration;
  costCalculation?: SavingsPlansCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeSavingsPlansSchema: Schema<ComputeSavingsPlans> = s.object<ComputeSavingsPlans>(
  {
    configuration: s.optional(s.lazy(() => computeSavingsPlansConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => savingsPlansCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
