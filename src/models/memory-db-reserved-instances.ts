import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memoryDbReservedInstancesConfigurationSchema,
  type MemoryDbReservedInstancesConfiguration,
} from "./memory-db-reserved-instances-configuration.js";
import {
  reservedInstancesCostCalculationSchema,
  type ReservedInstancesCostCalculation,
} from "./reserved-instances-cost-calculation.js";

export type MemoryDbReservedInstances = {
  configuration?: MemoryDbReservedInstancesConfiguration;
  costCalculation?: ReservedInstancesCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryDbReservedInstancesSchema: Schema<MemoryDbReservedInstances> =
  s.object<MemoryDbReservedInstances>(
    {
      configuration: s.optional(s.lazy(() => memoryDbReservedInstancesConfigurationSchema)),
      costCalculation: s.optional(s.lazy(() => reservedInstancesCostCalculationSchema)),
    },
    { additionalProperties: s.json() },
  );
