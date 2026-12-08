import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateWorkloadEstimateUsageEntrySchema,
  type BatchCreateWorkloadEstimateUsageEntry,
} from "./batch-create-workload-estimate-usage-entry.js";

export type BatchCreateWorkloadEstimateUsageRequest = {
  /** The ID of the Workload estimate for which you want to create the modeled usage. */
  workloadEstimateId: string;
  /** List of usage that you want to model in the Workload estimate. */
  usage: BatchCreateWorkloadEstimateUsageEntry[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateWorkloadEstimateUsageRequestSchema: Schema<BatchCreateWorkloadEstimateUsageRequest> =
  s.object<BatchCreateWorkloadEstimateUsageRequest>(
    {
      workloadEstimateId: s.string(),
      usage: s.array(s.lazy(() => batchCreateWorkloadEstimateUsageEntrySchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
