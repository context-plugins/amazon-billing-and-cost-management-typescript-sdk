import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateWorkloadEstimateUsageErrorSchema,
  type BatchUpdateWorkloadEstimateUsageError,
} from "./batch-update-workload-estimate-usage-error.js";
import {
  workloadEstimateUsageItemSchema,
  type WorkloadEstimateUsageItem,
} from "./workload-estimate-usage-item.js";

export type BatchUpdateWorkloadEstimateUsageResponse = {
  /** Returns the list of successful usage line items that were updated for a Workload estimate. */
  items?: WorkloadEstimateUsageItem[];
  /**
   * Returns the list of error reasons and usage line item IDs that could not be updated for the
   * Workload estimate.
   */
  errors?: BatchUpdateWorkloadEstimateUsageError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateWorkloadEstimateUsageResponseSchema: Schema<BatchUpdateWorkloadEstimateUsageResponse> =
  s.object<BatchUpdateWorkloadEstimateUsageResponse>(
    {
      items: s.optional(s.array(s.lazy(() => workloadEstimateUsageItemSchema))),
      errors: s.optional(s.array(s.lazy(() => batchUpdateWorkloadEstimateUsageErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
