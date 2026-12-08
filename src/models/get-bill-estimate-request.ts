import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBillEstimateRequest = {
  /** The unique identifier of the bill estimate to retrieve. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillEstimateRequestSchema: Schema<GetBillEstimateRequest> = s.object<GetBillEstimateRequest>(
  {
    identifier: s.string(),
  },
  { additionalProperties: s.json() },
);
