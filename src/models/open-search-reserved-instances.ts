import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchReservedInstancesConfigurationSchema,
  type OpenSearchReservedInstancesConfiguration,
} from "./open-search-reserved-instances-configuration.js";
import {
  reservedInstancesCostCalculationSchema,
  type ReservedInstancesCostCalculation,
} from "./reserved-instances-cost-calculation.js";

export type OpenSearchReservedInstances = {
  configuration?: OpenSearchReservedInstancesConfiguration;
  costCalculation?: ReservedInstancesCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchReservedInstancesSchema: Schema<OpenSearchReservedInstances> =
  s.object<OpenSearchReservedInstances>(
    {
      configuration: s.optional(s.lazy(() => openSearchReservedInstancesConfigurationSchema)),
      costCalculation: s.optional(s.lazy(() => reservedInstancesCostCalculationSchema)),
    },
    { additionalProperties: s.json() },
  );
