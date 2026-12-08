import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEnterpriseSupportContractDetailsRequest = {
  /** The billing month in YYYY-MM format. This must be a month in the past. */
  billingMonth: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEnterpriseSupportContractDetailsRequestSchema: Schema<GetEnterpriseSupportContractDetailsRequest> =
  s.object<GetEnterpriseSupportContractDetailsRequest>(
    {
      billingMonth: s.string(),
    },
    { additionalProperties: s.json() },
  );
