import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBillEstimateRequest = {
  /** The unique identifier of the bill estimate to delete. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBillEstimateRequestSchema: Schema<DeleteBillEstimateRequest> =
  s.object<DeleteBillEstimateRequest>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
