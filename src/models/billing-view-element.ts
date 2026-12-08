import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingExpressionSchema, type BillingExpression } from "./billing-expression.js";
import { billingViewHealthStatusSchema, type BillingViewHealthStatus } from "./billing-view-health-status.js";
import { billingViewTypeSchema, type BillingViewType } from "./billing-view-type.js";

export type BillingViewElement = {
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arn?: string;
  /** The account name of the billing view. */
  name?: string;
  /** The description of the billing view. */
  description?: string;
  /** The type of billing group. */
  billingViewType?: BillingViewType;
  /** The account owner of the billing view. */
  ownerAccountId?: string;
  /**
   * The Amazon Web Services account ID that owns the source billing view, if this is a derived
   * billing view.
   */
  sourceAccountId?: string;
  dataFilterExpression?: BillingExpression;
  /** The time when the billing view was created. */
  createdAt?: string;
  /** The time when the billing view was last updated. */
  updatedAt?: string;
  /** The number of billing views that use this billing view as a source. */
  derivedViewCount?: number;
  /** The number of source views associated with this billing view. */
  sourceViewCount?: number;
  /** The timestamp of when the billing view definition was last updated. */
  viewDefinitionLastUpdatedAt?: string;
  healthStatus?: BillingViewHealthStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingViewElementSchema: Schema<BillingViewElement> = s.object<BillingViewElement>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    billingViewType: s.optional(s.lazy(() => billingViewTypeSchema)),
    ownerAccountId: s.optional(s.string()),
    sourceAccountId: s.optional(s.string()),
    dataFilterExpression: s.optional(s.lazy(() => billingExpressionSchema)),
    createdAt: s.optional(s.string()),
    updatedAt: s.optional(s.string()),
    derivedViewCount: s.optional(s.int()),
    sourceViewCount: s.optional(s.int()),
    viewDefinitionLastUpdatedAt: s.optional(s.string()),
    healthStatus: s.optional(s.lazy(() => billingViewHealthStatusSchema)),
  },
  { additionalProperties: s.json() },
);
