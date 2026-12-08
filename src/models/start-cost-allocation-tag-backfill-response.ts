import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costAllocationTagBackfillRequestSchema,
  type CostAllocationTagBackfillRequest,
} from "./cost-allocation-tag-backfill-request.js";

export type StartCostAllocationTagBackfillResponse = {
  backfillRequest?: CostAllocationTagBackfillRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCostAllocationTagBackfillResponseSchema: Schema<StartCostAllocationTagBackfillResponse> =
  s.object<StartCostAllocationTagBackfillResponse>(
    {
      backfillRequest: s.optional(s.lazy(() => costAllocationTagBackfillRequestSchema)),
      _keysMap: {
        backfillRequest: "BackfillRequest",
      },
    },
    { additionalProperties: s.json() },
  );
