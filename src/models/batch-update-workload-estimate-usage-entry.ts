import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchUpdateWorkloadEstimateUsageEntry = {
  /** The unique identifier of the usage estimate to update. */
  id: string;
  /** The updated group identifier for the usage estimate. */
  group?: string;
  /** The updated estimated usage amount. */
  amount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateWorkloadEstimateUsageEntrySchema: Schema<BatchUpdateWorkloadEstimateUsageEntry> =
  s.object<BatchUpdateWorkloadEstimateUsageEntry>(
    {
      id: s.string(),
      group: s.optional(s.string()),
      amount: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
