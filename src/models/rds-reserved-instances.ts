import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsReservedInstancesConfigurationSchema,
  type RdsReservedInstancesConfiguration,
} from "./rds-reserved-instances-configuration.js";
import {
  reservedInstancesCostCalculationSchema,
  type ReservedInstancesCostCalculation,
} from "./reserved-instances-cost-calculation.js";

export type RdsReservedInstances = {
  configuration?: RdsReservedInstancesConfiguration;
  costCalculation?: ReservedInstancesCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsReservedInstancesSchema: Schema<RdsReservedInstances> = s.object<RdsReservedInstances>(
  {
    configuration: s.optional(s.lazy(() => rdsReservedInstancesConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => reservedInstancesCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
