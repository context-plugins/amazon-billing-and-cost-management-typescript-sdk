import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  elastiCacheReservedInstancesConfigurationSchema,
  type ElastiCacheReservedInstancesConfiguration,
} from "./elasti-cache-reserved-instances-configuration.js";
import {
  reservedInstancesCostCalculationSchema,
  type ReservedInstancesCostCalculation,
} from "./reserved-instances-cost-calculation.js";

export type ElastiCacheReservedInstances = {
  configuration?: ElastiCacheReservedInstancesConfiguration;
  costCalculation?: ReservedInstancesCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elastiCacheReservedInstancesSchema: Schema<ElastiCacheReservedInstances> =
  s.object<ElastiCacheReservedInstances>(
    {
      configuration: s.optional(s.lazy(() => elastiCacheReservedInstancesConfigurationSchema)),
      costCalculation: s.optional(s.lazy(() => reservedInstancesCostCalculationSchema)),
    },
    { additionalProperties: s.json() },
  );
