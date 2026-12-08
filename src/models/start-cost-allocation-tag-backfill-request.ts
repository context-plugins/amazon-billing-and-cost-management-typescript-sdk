import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartCostAllocationTagBackfillRequest = {
  /**
   * The date you want the backfill to start from. The date can only be a first day of the month (a
   * billing start date). Dates can't precede the previous twelve months, or in the future.
   */
  backfillFrom: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCostAllocationTagBackfillRequestSchema: Schema<StartCostAllocationTagBackfillRequest> =
  s.object<StartCostAllocationTagBackfillRequest>(
    {
      backfillFrom: s.string(),
      _keysMap: {
        backfillFrom: "BackfillFrom",
      },
    },
    { additionalProperties: s.json() },
  );
