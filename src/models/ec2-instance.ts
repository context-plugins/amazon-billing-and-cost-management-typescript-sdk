import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ec2InstanceConfigurationSchema,
  type Ec2InstanceConfiguration,
} from "./ec2-instance-configuration.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type Ec2Instance = {
  configuration?: Ec2InstanceConfiguration;
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceSchema: Schema<Ec2Instance> = s.object<Ec2Instance>(
  {
    configuration: s.optional(s.lazy(() => ec2InstanceConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
