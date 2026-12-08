import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateBillEstimateRequest = {
  /** The unique identifier of the bill estimate to update. */
  identifier: string;
  /** The new name for the bill estimate. */
  name?: string;
  /** The new expiration date for the bill estimate. */
  expiresAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillEstimateRequestSchema: Schema<UpdateBillEstimateRequest> =
  s.object<UpdateBillEstimateRequest>(
    {
      identifier: s.string(),
      name: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
