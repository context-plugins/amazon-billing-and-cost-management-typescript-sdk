import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateBillingViewResponse = {
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arn: string;
  /** The time when the billing view was last updated. */
  updatedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillingViewResponseSchema: Schema<UpdateBillingViewResponse> =
  s.object<UpdateBillingViewResponse>(
    {
      arn: s.string(),
      updatedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
