import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  auroraDbClusterStorageConfigurationSchema,
  type AuroraDbClusterStorageConfiguration,
} from "./aurora-db-cluster-storage-configuration.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type AuroraDbClusterStorage = {
  configuration?: AuroraDbClusterStorageConfiguration;
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auroraDbClusterStorageSchema: Schema<AuroraDbClusterStorage> = s.object<AuroraDbClusterStorage>(
  {
    configuration: s.optional(s.lazy(() => auroraDbClusterStorageConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
