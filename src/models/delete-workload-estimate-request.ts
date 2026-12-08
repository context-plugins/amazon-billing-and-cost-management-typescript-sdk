import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWorkloadEstimateRequest = {
  /** The unique identifier of the workload estimate to delete. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWorkloadEstimateRequestSchema: Schema<DeleteWorkloadEstimateRequest> =
  s.object<DeleteWorkloadEstimateRequest>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
