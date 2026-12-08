import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rdsDbInstanceConfigurationSchema,
  type RdsDbInstanceConfiguration,
} from "./rds-db-instance-configuration.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type RdsDbInstance = {
  configuration?: RdsDbInstanceConfiguration;
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDbInstanceSchema: Schema<RdsDbInstance> = s.object<RdsDbInstance>(
  {
    configuration: s.optional(s.lazy(() => rdsDbInstanceConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
