import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computationRuleSchema, type ComputationRule } from "./computation-rule.js";
import { currencyCodeSchema, type CurrencyCode } from "./currency-code.js";
import {
  listCustomLineItemChargeDetailsSchema,
  type ListCustomLineItemChargeDetails,
} from "./list-custom-line-item-charge-details.js";
import { presentationObjectSchema, type PresentationObject } from "./presentation-object.js";

export type CustomLineItemListElement = {
  /** The Amazon Resource Names (ARNs) for custom line items. */
  arn?: string;
  /** The custom line item's name. */
  name?: string;
  chargeDetails?: ListCustomLineItemChargeDetails;
  /** The custom line item's charge value currency. Only one of the valid values can be used. */
  currencyCode?: CurrencyCode;
  /**
   * The custom line item's description. This is shown on the Bills page in association with the
   * charge value.
   */
  description?: string;
  /** The product code that's associated with the custom line item. */
  productCode?: string;
  /**
   * The Amazon Resource Name (ARN) that references the billing group where the custom line item
   * applies to.
   */
  billingGroupArn?: string;
  /** The time created. */
  creationTime?: number;
  /** The most recent time when the custom line item was modified. */
  lastModifiedTime?: number;
  /** The number of resources that are associated to the custom line item. */
  associationSize?: number;
  /** The Amazon Web Services account in which this custom line item will be applied to. */
  accountId?: string;
  /**
   * The computation rule that determines how the custom line item charges are computed and
   * reflected in the bill.
   */
  computationRule?: ComputationRule;
  presentationDetails?: PresentationObject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customLineItemListElementSchema: Schema<CustomLineItemListElement> =
  s.object<CustomLineItemListElement>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      chargeDetails: s.optional(s.lazy(() => listCustomLineItemChargeDetailsSchema)),
      currencyCode: s.optional(s.lazy(() => currencyCodeSchema)),
      description: s.optional(s.string()),
      productCode: s.optional(s.string()),
      billingGroupArn: s.optional(s.string()),
      creationTime: s.optional(s.int()),
      lastModifiedTime: s.optional(s.int()),
      associationSize: s.optional(s.int()),
      accountId: s.optional(s.string()),
      computationRule: s.optional(s.lazy(() => computationRuleSchema)),
      presentationDetails: s.optional(s.lazy(() => presentationObjectSchema)),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        chargeDetails: "ChargeDetails",
        currencyCode: "CurrencyCode",
        description: "Description",
        productCode: "ProductCode",
        billingGroupArn: "BillingGroupArn",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
        associationSize: "AssociationSize",
        accountId: "AccountId",
        computationRule: "ComputationRule",
        presentationDetails: "PresentationDetails",
      },
    },
    { additionalProperties: s.json() },
  );
