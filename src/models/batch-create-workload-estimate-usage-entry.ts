import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historicalUsageEntitySchema, type HistoricalUsageEntity } from "./historical-usage-entity.js";

export type BatchCreateWorkloadEstimateUsageEntry = {
  /** The Amazon Web Services service code for this usage estimate. */
  serviceCode: string;
  /** The type of usage being estimated. */
  usageType: string;
  /** The specific operation associated with this usage estimate. */
  operation: string;
  /** A unique identifier for this entry in the batch operation. */
  key: string;
  /** An optional group identifier for the usage estimate. */
  group?: string;
  /** The Amazon Web Services account ID associated with this usage estimate. */
  usageAccountId: string;
  /** The estimated usage amount. */
  amount: number;
  historicalUsage?: HistoricalUsageEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateWorkloadEstimateUsageEntrySchema: Schema<BatchCreateWorkloadEstimateUsageEntry> =
  s.object<BatchCreateWorkloadEstimateUsageEntry>(
    {
      serviceCode: s.string(),
      usageType: s.string(),
      operation: s.string(),
      key: s.string(),
      group: s.optional(s.string()),
      usageAccountId: s.string(),
      amount: s.float64(),
      historicalUsage: s.optional(s.lazy(() => historicalUsageEntitySchema)),
    },
    { additionalProperties: s.json() },
  );
