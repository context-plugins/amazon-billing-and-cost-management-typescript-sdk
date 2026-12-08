import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customLineItemBillingPeriodRangeSchema,
  type CustomLineItemBillingPeriodRange,
} from "./custom-line-item-billing-period-range.js";
import {
  updateCustomLineItemChargeDetailsSchema,
  type UpdateCustomLineItemChargeDetails,
} from "./update-custom-line-item-charge-details.js";

export type UpdateCustomLineItemRequest = {
  /** The ARN of the custom line item to be updated. */
  arn: string;
  /** The new name for the custom line item. */
  name?: string;
  /** The new line item description of the custom line item. */
  description?: string;
  chargeDetails?: UpdateCustomLineItemChargeDetails;
  billingPeriodRange?: CustomLineItemBillingPeriodRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCustomLineItemRequestSchema: Schema<UpdateCustomLineItemRequest> =
  s.object<UpdateCustomLineItemRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      chargeDetails: s.optional(s.lazy(() => updateCustomLineItemChargeDetailsSchema)),
      billingPeriodRange: s.optional(s.lazy(() => customLineItemBillingPeriodRangeSchema)),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        description: "Description",
        chargeDetails: "ChargeDetails",
        billingPeriodRange: "BillingPeriodRange",
      },
    },
    { additionalProperties: s.json() },
  );
