import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backfillStatusSchema, type BackfillStatus } from "./backfill-status.js";

export type CostAllocationTagBackfillRequest = {
  /** The date the backfill starts from. */
  backfillFrom?: string;
  /** The time when the backfill was requested. */
  requestedAt?: string;
  /** The backfill completion time. */
  completedAt?: string;
  /** The status of the cost allocation tag backfill request. */
  backfillStatus?: BackfillStatus;
  /** The time when the backfill status was last updated. */
  lastUpdatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costAllocationTagBackfillRequestSchema: Schema<CostAllocationTagBackfillRequest> =
  s.object<CostAllocationTagBackfillRequest>(
    {
      backfillFrom: s.optional(s.string()),
      requestedAt: s.optional(s.string()),
      completedAt: s.optional(s.string()),
      backfillStatus: s.optional(s.lazy(() => backfillStatusSchema)),
      lastUpdatedAt: s.optional(s.string()),
      _keysMap: {
        backfillFrom: "BackfillFrom",
        requestedAt: "RequestedAt",
        completedAt: "CompletedAt",
        backfillStatus: "BackfillStatus",
        lastUpdatedAt: "LastUpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
