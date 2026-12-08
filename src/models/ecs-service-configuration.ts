import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigurationSchema, type ComputeConfiguration } from "./compute-configuration.js";

export type EcsServiceConfiguration = {
  compute?: ComputeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecsServiceConfigurationSchema: Schema<EcsServiceConfiguration> =
  s.object<EcsServiceConfiguration>(
    {
      compute: s.optional(s.lazy(() => computeConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
