import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteWorkloadEstimateUsageErrorSchema,
  type BatchDeleteWorkloadEstimateUsageError,
} from "./batch-delete-workload-estimate-usage-error.js";

export type BatchDeleteWorkloadEstimateUsageResponse = {
  /**
   * Returns the list of errors reason and the usage item keys that cannot be deleted from the
   * Workload estimate.
   */
  errors?: BatchDeleteWorkloadEstimateUsageError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteWorkloadEstimateUsageResponseSchema: Schema<BatchDeleteWorkloadEstimateUsageResponse> =
  s.object<BatchDeleteWorkloadEstimateUsageResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => batchDeleteWorkloadEstimateUsageErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
