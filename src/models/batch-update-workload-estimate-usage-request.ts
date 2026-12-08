import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateWorkloadEstimateUsageEntrySchema,
  type BatchUpdateWorkloadEstimateUsageEntry,
} from "./batch-update-workload-estimate-usage-entry.js";

export type BatchUpdateWorkloadEstimateUsageRequest = {
  /** The ID of the Workload estimate for which you want to modify the usage lines. */
  workloadEstimateId: string;
  /**
   * List of usage line amounts and usage group that you want to update in a Workload estimate
   * identified by the usage ID.
   */
  usage: BatchUpdateWorkloadEstimateUsageEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateWorkloadEstimateUsageRequestSchema: Schema<BatchUpdateWorkloadEstimateUsageRequest> =
  s.object<BatchUpdateWorkloadEstimateUsageRequest>(
    {
      workloadEstimateId: s.string(),
      usage: s.array(s.lazy(() => batchUpdateWorkloadEstimateUsageEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
