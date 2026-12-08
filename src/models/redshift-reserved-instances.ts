import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redshiftReservedInstancesConfigurationSchema,
  type RedshiftReservedInstancesConfiguration,
} from "./redshift-reserved-instances-configuration.js";
import {
  reservedInstancesCostCalculationSchema,
  type ReservedInstancesCostCalculation,
} from "./reserved-instances-cost-calculation.js";

export type RedshiftReservedInstances = {
  configuration?: RedshiftReservedInstancesConfiguration;
  costCalculation?: ReservedInstancesCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftReservedInstancesSchema: Schema<RedshiftReservedInstances> =
  s.object<RedshiftReservedInstances>(
    {
      configuration: s.optional(s.lazy(() => redshiftReservedInstancesConfigurationSchema)),
      costCalculation: s.optional(s.lazy(() => reservedInstancesCostCalculationSchema)),
    },
    { additionalProperties: s.json() },
  );
