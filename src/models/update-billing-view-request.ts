import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingExpressionSchema, type BillingExpression } from "./billing-expression.js";

export type UpdateBillingViewRequest = {
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arn: string;
  /** The name of the billing view. */
  name?: string;
  /** The description of the billing view. */
  description?: string;
  dataFilterExpression?: BillingExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillingViewRequestSchema: Schema<UpdateBillingViewRequest> =
  s.object<UpdateBillingViewRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      dataFilterExpression: s.optional(s.lazy(() => billingExpressionSchema)),
    },
    { additionalProperties: s.json() },
  );
