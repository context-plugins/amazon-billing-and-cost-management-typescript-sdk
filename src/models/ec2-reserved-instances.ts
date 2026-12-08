import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ec2ReservedInstancesConfigurationSchema,
  type Ec2ReservedInstancesConfiguration,
} from "./ec2-reserved-instances-configuration.js";
import {
  reservedInstancesCostCalculationSchema,
  type ReservedInstancesCostCalculation,
} from "./reserved-instances-cost-calculation.js";

export type Ec2ReservedInstances = {
  configuration?: Ec2ReservedInstancesConfiguration;
  costCalculation?: ReservedInstancesCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ReservedInstancesSchema: Schema<Ec2ReservedInstances> = s.object<Ec2ReservedInstances>(
  {
    configuration: s.optional(s.lazy(() => ec2ReservedInstancesConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => reservedInstancesCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
