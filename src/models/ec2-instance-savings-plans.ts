import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ec2InstanceSavingsPlansConfigurationSchema,
  type Ec2InstanceSavingsPlansConfiguration,
} from "./ec2-instance-savings-plans-configuration.js";
import {
  savingsPlansCostCalculationSchema,
  type SavingsPlansCostCalculation,
} from "./savings-plans-cost-calculation.js";

export type Ec2InstanceSavingsPlans = {
  configuration?: Ec2InstanceSavingsPlansConfiguration;
  costCalculation?: SavingsPlansCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceSavingsPlansSchema: Schema<Ec2InstanceSavingsPlans> =
  s.object<Ec2InstanceSavingsPlans>(
    {
      configuration: s.optional(s.lazy(() => ec2InstanceSavingsPlansConfigurationSchema)),
      costCalculation: s.optional(s.lazy(() => savingsPlansCostCalculationSchema)),
    },
    { additionalProperties: s.json() },
  );
