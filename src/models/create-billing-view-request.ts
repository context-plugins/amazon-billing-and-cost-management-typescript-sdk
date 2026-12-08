import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingExpressionSchema, type BillingExpression } from "./billing-expression.js";
import { billingResourceTagSchema, type BillingResourceTag } from "./billing-resource-tag.js";

export type CreateBillingViewRequest = {
  /** The name of the billing view. */
  name: string;
  /** The description of the billing view. */
  description?: string;
  /** A list of billing views used as the data source for the custom billing view. */
  sourceViews: string[];
  dataFilterExpression?: BillingExpression;
  /**
   * A unique, case-sensitive identifier you specify to ensure idempotency of the request.
   * Idempotency ensures that an API request completes no more than one time. If the original
   * request completes successfully, any subsequent retries complete successfully without performing
   * any further actions with an idempotent request.
   */
  clientToken?: string;
  /** A list of key value map specifying tags associated to the billing view being created. */
  resourceTags?: BillingResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBillingViewRequestSchema: Schema<CreateBillingViewRequest> =
  s.object<CreateBillingViewRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      sourceViews: s.array(s.string()),
      dataFilterExpression: s.optional(s.lazy(() => billingExpressionSchema)),
      clientToken: s.optional(s.string()),
      resourceTags: s.optional(s.array(s.lazy(() => billingResourceTagSchema))),
    },
    { additionalProperties: s.json() },
  );
