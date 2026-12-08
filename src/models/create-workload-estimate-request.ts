import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rateTypeSchema, type RateType } from "./rate-type.js";

export type CreateWorkloadEstimateRequest = {
  /** A descriptive name for the workload estimate. */
  name: string;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** The type of pricing rates to use for the estimate. */
  rateType?: RateType;
  /** The tags to apply to the workload estimate. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkloadEstimateRequestSchema: Schema<CreateWorkloadEstimateRequest> =
  s.object<CreateWorkloadEstimateRequest>(
    {
      name: s.string(),
      clientToken: s.optional(s.string()),
      rateType: s.optional(s.lazy(() => rateTypeSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
