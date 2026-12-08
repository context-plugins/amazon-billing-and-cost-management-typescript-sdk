import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ecsServiceConfigurationSchema, type EcsServiceConfiguration } from "./ecs-service-configuration.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type EcsService = {
  configuration?: EcsServiceConfiguration;
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsServiceSchema: Schema<EcsService> = s.object<EcsService>(
  {
    configuration: s.optional(s.lazy(() => ecsServiceConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
