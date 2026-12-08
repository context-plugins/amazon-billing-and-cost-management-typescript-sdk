import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBillingViewResponse = {
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBillingViewResponseSchema: Schema<DeleteBillingViewResponse> =
  s.object<DeleteBillingViewResponse>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
