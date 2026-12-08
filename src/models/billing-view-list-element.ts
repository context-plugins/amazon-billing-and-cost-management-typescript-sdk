import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingViewHealthStatusSchema, type BillingViewHealthStatus } from "./billing-view-health-status.js";
import {
  billingViewTypeBillingViewListElementSchema,
  type BillingViewTypeBillingViewListElement,
} from "./billing-view-type-billing-view-list-element.js";

export type BillingViewListElement = {
  /** The Amazon Resource Name (ARN) that can be used to uniquely identify the billing view. */
  arn?: string;
  /** A list of names of the Billing view. */
  name?: string;
  /** The description of the billing view. */
  description?: string;
  /** The list of owners of the Billing view. */
  ownerAccountId?: string;
  /**
   * The Amazon Web Services account ID that owns the source billing view, if this is a derived
   * billing view.
   */
  sourceAccountId?: string;
  /** The type of billing view. */
  billingViewType?: BillingViewTypeBillingViewListElement;
  healthStatus?: BillingViewHealthStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingViewListElementSchema: Schema<BillingViewListElement> = s.object<BillingViewListElement>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    ownerAccountId: s.optional(s.string()),
    sourceAccountId: s.optional(s.string()),
    billingViewType: s.optional(s.lazy(() => billingViewTypeBillingViewListElementSchema)),
    healthStatus: s.optional(s.lazy(() => billingViewHealthStatusSchema)),
  },
  { additionalProperties: s.json() },
);
