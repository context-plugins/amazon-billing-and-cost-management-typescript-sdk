import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetBillingViewRequest = {
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillingViewRequestSchema: Schema<GetBillingViewRequest> = s.object<GetBillingViewRequest>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
