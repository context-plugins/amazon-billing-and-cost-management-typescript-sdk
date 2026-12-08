import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CostOptimizationHubResourceNotFoundExceptionError = {
  message: string;
  /** The identifier of the resource that was not found. */
  resourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costOptimizationHubResourceNotFoundExceptionErrorSchema: Schema<CostOptimizationHubResourceNotFoundExceptionError> =
  s.object<CostOptimizationHubResourceNotFoundExceptionError>(
    {
      message: s.string(),
      resourceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
