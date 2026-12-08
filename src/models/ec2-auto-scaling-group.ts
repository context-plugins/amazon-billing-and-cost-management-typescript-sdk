import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ec2AutoScalingGroupConfigurationSchema,
  type Ec2AutoScalingGroupConfiguration,
} from "./ec2-auto-scaling-group-configuration.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type Ec2AutoScalingGroup = {
  configuration?: Ec2AutoScalingGroupConfiguration;
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2AutoScalingGroupSchema: Schema<Ec2AutoScalingGroup> = s.object<Ec2AutoScalingGroup>(
  {
    configuration: s.optional(s.lazy(() => ec2AutoScalingGroupConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
