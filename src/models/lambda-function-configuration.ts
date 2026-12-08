import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigurationSchema, type ComputeConfiguration } from "./compute-configuration.js";

export type LambdaFunctionConfiguration = {
  compute?: ComputeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionConfigurationSchema: Schema<LambdaFunctionConfiguration> =
  s.object<LambdaFunctionConfiguration>(
    {
      compute: s.optional(s.lazy(() => computeConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
