import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsDbInstanceStorageConfigurationSchema,
  type RdsDbInstanceStorageConfiguration,
} from "./rds-db-instance-storage-configuration.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type RdsDbInstanceStorage = {
  configuration?: RdsDbInstanceStorageConfiguration;
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDbInstanceStorageSchema: Schema<RdsDbInstanceStorage> = s.object<RdsDbInstanceStorage>(
  {
    configuration: s.optional(s.lazy(() => rdsDbInstanceStorageConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
