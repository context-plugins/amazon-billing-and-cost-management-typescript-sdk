import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateWorkloadEstimateUsageErrorSchema,
  type BatchCreateWorkloadEstimateUsageError,
} from "./batch-create-workload-estimate-usage-error.js";
import {
  batchCreateWorkloadEstimateUsageItemSchema,
  type BatchCreateWorkloadEstimateUsageItem,
} from "./batch-create-workload-estimate-usage-item.js";

export type BatchCreateWorkloadEstimateUsageResponse = {
  /**
   * Returns the list of successful usage line items that were created for the Workload estimate.
   */
  items?: BatchCreateWorkloadEstimateUsageItem[];
  /**
   * Returns the list of errors reason and the usage item keys that cannot be created in the
   * Workload estimate.
   */
  errors?: BatchCreateWorkloadEstimateUsageError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateWorkloadEstimateUsageResponseSchema: Schema<BatchCreateWorkloadEstimateUsageResponse> =
  s.object<BatchCreateWorkloadEstimateUsageResponse>(
    {
      items: s.optional(s.array(s.lazy(() => batchCreateWorkloadEstimateUsageItemSchema))),
      errors: s.optional(s.array(s.lazy(() => batchCreateWorkloadEstimateUsageErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
