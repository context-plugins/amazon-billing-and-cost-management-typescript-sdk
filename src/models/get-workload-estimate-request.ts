import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetWorkloadEstimateRequest = {
  /** The unique identifier of the workload estimate to retrieve. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWorkloadEstimateRequestSchema: Schema<GetWorkloadEstimateRequest> =
  s.object<GetWorkloadEstimateRequest>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
