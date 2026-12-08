import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateBillingViewResponse = {
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arn: string;
  /** The time when the billing view was created. */
  createdAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBillingViewResponseSchema: Schema<CreateBillingViewResponse> =
  s.object<CreateBillingViewResponse>(
    {
      arn: s.string(),
      createdAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
