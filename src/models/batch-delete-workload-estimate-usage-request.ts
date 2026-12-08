import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteWorkloadEstimateUsageRequest = {
  /** The ID of the Workload estimate for which you want to delete the modeled usage. */
  workloadEstimateId: string;
  /** List of usage that you want to delete from the Workload estimate. */
  ids: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteWorkloadEstimateUsageRequestSchema: Schema<BatchDeleteWorkloadEstimateUsageRequest> =
  s.object<BatchDeleteWorkloadEstimateUsageRequest>(
    {
      workloadEstimateId: s.string(),
      ids: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
