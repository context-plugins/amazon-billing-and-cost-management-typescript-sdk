import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteBillingViewRequest = {
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arn: string;
  /**
   * If set to true, forces deletion of the billing view even if it has derived resources (e.g.
   * other billing views or budgets). Use with caution as this may break dependent resources.
   */
  force?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBillingViewRequestSchema: Schema<DeleteBillingViewRequest> =
  s.object<DeleteBillingViewRequest>(
    {
      arn: s.string(),
      force: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
