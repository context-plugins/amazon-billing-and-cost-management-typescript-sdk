import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computationRuleCreateCustomLineItemRequestSchema,
  type ComputationRuleCreateCustomLineItemRequest,
} from "./computation-rule-create-custom-line-item-request.js";
import {
  customLineItemBillingPeriodRangeSchema,
  type CustomLineItemBillingPeriodRange,
} from "./custom-line-item-billing-period-range.js";
import {
  customLineItemChargeDetailsSchema,
  type CustomLineItemChargeDetails,
} from "./custom-line-item-charge-details.js";
import { presentationObjectSchema, type PresentationObject } from "./presentation-object.js";

export type CreateCustomLineItemRequest = {
  /** The name of the custom line item. */
  name: string;
  /**
   * The description of the custom line item. This is shown on the Bills page in association with
   * the charge value.
   */
  description: string;
  /**
   * The Amazon Resource Name (ARN) that references the billing group where the custom line item
   * applies to.
   */
  billingGroupArn: string;
  billingPeriodRange?: CustomLineItemBillingPeriodRange;
  /** A map that contains tag keys and tag values that are attached to a custom line item. */
  tags?: Record<string, string>;
  chargeDetails: CustomLineItemChargeDetails;
  /** The Amazon Web Services account in which this custom line item will be applied to. */
  accountId?: string;
  /** Specifies how the custom line item charges are computed. */
  computationRule?: ComputationRuleCreateCustomLineItemRequest;
  presentationDetails?: PresentationObject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCustomLineItemRequestSchema: Schema<CreateCustomLineItemRequest> =
  s.object<CreateCustomLineItemRequest>(
    {
      name: s.string(),
      description: s.string(),
      billingGroupArn: s.string(),
      billingPeriodRange: s.optional(s.lazy(() => customLineItemBillingPeriodRangeSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      chargeDetails: customLineItemChargeDetailsSchema,
      accountId: s.optional(s.string()),
      computationRule: s.optional(s.lazy(() => computationRuleCreateCustomLineItemRequestSchema)),
      presentationDetails: s.optional(s.lazy(() => presentationObjectSchema)),
      _keysMap: {
        name: "Name",
        description: "Description",
        billingGroupArn: "BillingGroupArn",
        billingPeriodRange: "BillingPeriodRange",
        tags: "Tags",
        chargeDetails: "ChargeDetails",
        accountId: "AccountId",
        computationRule: "ComputationRule",
        presentationDetails: "PresentationDetails",
      },
    },
    { additionalProperties: s.json() },
  );
