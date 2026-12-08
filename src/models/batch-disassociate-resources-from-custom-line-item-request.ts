import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customLineItemBillingPeriodRangeSchema,
  type CustomLineItemBillingPeriodRange,
} from "./custom-line-item-billing-period-range.js";

export type BatchDisassociateResourcesFromCustomLineItemRequest = {
  /** A percentage custom line item ARN to disassociate the resources from. */
  targetArn: string;
  /** A list containing the ARNs of resources to be disassociated. */
  resourceArns: string[];
  billingPeriodRange?: CustomLineItemBillingPeriodRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateResourcesFromCustomLineItemRequestSchema: Schema<BatchDisassociateResourcesFromCustomLineItemRequest> =
  s.object<BatchDisassociateResourcesFromCustomLineItemRequest>(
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
