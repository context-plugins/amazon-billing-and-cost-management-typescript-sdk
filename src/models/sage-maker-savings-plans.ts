import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sageMakerSavingsPlansConfigurationSchema,
  type SageMakerSavingsPlansConfiguration,
} from "./sage-maker-savings-plans-configuration.js";
import {
  savingsPlansCostCalculationSchema,
  type SavingsPlansCostCalculation,
} from "./savings-plans-cost-calculation.js";

export type SageMakerSavingsPlans = {
  configuration?: SageMakerSavingsPlansConfiguration;
  costCalculation?: SavingsPlansCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sageMakerSavingsPlansSchema: Schema<SageMakerSavingsPlans> = s.object<SageMakerSavingsPlans>(
  {
    configuration: s.optional(s.lazy(() => sageMakerSavingsPlansConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => savingsPlansCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
