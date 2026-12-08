import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeVariantJgylwsSchema, type ErrorCodeVariantJgylws } from "./error-code-variant-jgylws.js";

export type BatchDeleteWorkloadEstimateUsageError = {
  /** The ID of the error. */
  id?: string;
  /** The message that describes the error. */
  errorMessage?: string;
  /** The code associated with the error. */
  errorCode?: ErrorCodeVariantJgylws;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteWorkloadEstimateUsageErrorSchema: Schema<BatchDeleteWorkloadEstimateUsageError> =
  s.object<BatchDeleteWorkloadEstimateUsageError>(
    {
      id: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeVariantJgylwsSchema)),
    },
    { additionalProperties: s.json() },
  );
