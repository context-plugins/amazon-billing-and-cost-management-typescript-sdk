import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateWorkloadEstimateRequest = {
  /** The unique identifier of the workload estimate to update. */
  identifier: string;
  /** The new name for the workload estimate. */
  name?: string;
  /** The new expiration date for the workload estimate. */
  expiresAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkloadEstimateRequestSchema: Schema<UpdateWorkloadEstimateRequest> =
  s.object<UpdateWorkloadEstimateRequest>(
    {
      identifier: s.string(),
      name: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
