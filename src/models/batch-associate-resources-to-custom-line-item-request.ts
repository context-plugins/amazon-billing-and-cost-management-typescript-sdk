import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customLineItemBillingPeriodRangeSchema,
  type CustomLineItemBillingPeriodRange,
} from "./custom-line-item-billing-period-range.js";

export type BatchAssociateResourcesToCustomLineItemRequest = {
  /** A percentage custom line item ARN to associate the resources to. */
  targetArn: string;
  /** A list containing the ARNs of the resources to be associated. */
  resourceArns: string[];
  billingPeriodRange?: CustomLineItemBillingPeriodRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateResourcesToCustomLineItemRequestSchema: Schema<BatchAssociateResourcesToCustomLineItemRequest> =
  s.object<BatchAssociateResourcesToCustomLineItemRequest>(
    {
      targetArn: s.string(),
      resourceArns: s.array(s.string()),
      billingPeriodRange: s.optional(s.lazy(() => customLineItemBillingPeriodRangeSchema)),
      _keysMap: {
        targetArn: "TargetArn",
        resourceArns: "ResourceArns",
        billingPeriodRange: "BillingPeriodRange",
      },
    },
    { additionalProperties: s.json() },
  );
