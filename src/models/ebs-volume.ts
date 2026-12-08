import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ebsVolumeConfigurationSchema, type EbsVolumeConfiguration } from "./ebs-volume-configuration.js";
import { resourceCostCalculationSchema, type ResourceCostCalculation } from "./resource-cost-calculation.js";

export type EbsVolume = {
  configuration?: EbsVolumeConfiguration;
  costCalculation?: ResourceCostCalculation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsVolumeSchema: Schema<EbsVolume> = s.object<EbsVolume>(
  {
    configuration: s.optional(s.lazy(() => ebsVolumeConfigurationSchema)),
    costCalculation: s.optional(s.lazy(() => resourceCostCalculationSchema)),
  },
  { additionalProperties: s.json() },
);
