import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customLineItemBillingPeriodRangeSchema,
  type CustomLineItemBillingPeriodRange,
} from "./custom-line-item-billing-period-range.js";

export type DeleteCustomLineItemRequest = {
  /** The ARN of the custom line item to be deleted. */
  arn: string;
  billingPeriodRange?: CustomLineItemBillingPeriodRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCustomLineItemRequestSchema: Schema<DeleteCustomLineItemRequest> =
  s.object<DeleteCustomLineItemRequest>(
    {
      arn: s.string(),
      billingPeriodRange: s.optional(s.lazy(() => customLineItemBillingPeriodRangeSchema)),
      _keysMap: {
        arn: "Arn",
        billingPeriodRange: "BillingPeriodRange",
      },
    },
    { additionalProperties: s.json() },
  );
