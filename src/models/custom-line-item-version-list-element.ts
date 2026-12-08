import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computationRuleCustomLineItemVersionListElementSchema,
  type ComputationRuleCustomLineItemVersionListElement,
} from "./computation-rule-custom-line-item-version-list-element.js";
import {
  currencyCodeCustomLineItemVersionListElementSchema,
  type CurrencyCodeCustomLineItemVersionListElement,
} from "./currency-code-custom-line-item-version-list-element.js";
import {
  listCustomLineItemChargeDetailsSchema,
  type ListCustomLineItemChargeDetails,
} from "./list-custom-line-item-charge-details.js";
import { presentationObjectSchema, type PresentationObject } from "./presentation-object.js";

export type CustomLineItemVersionListElement = {
  /** The name of the custom line item. */
  name?: string;
  chargeDetails?: ListCustomLineItemChargeDetails;
  /** The charge value currency of the custom line item. */
  currencyCode?: CurrencyCodeCustomLineItemVersionListElement;
  /** The description of the custom line item. */
  description?: string;
  /** The product code that’s associated with the custom line item. */
  productCode?: string;
  /** The Amazon Resource Name (ARN) of the billing group that the custom line item applies to. */
  billingGroupArn?: string;
  /** The time when the custom line item version was created. */
  creationTime?: number;
  /** The most recent time that the custom line item version was modified. */
  lastModifiedTime?: number;
  /** The number of resources that are associated with the custom line item. */
  associationSize?: number;
  /** The start billing period of the custom line item version. */
  startBillingPeriod?: string;
  /** The end billing period of the custom line item version. */
  endBillingPeriod?: string;
  /** A list of custom line item Amazon Resource Names (ARNs) to retrieve information. */
  arn?: string;
  /** The inclusive start time. */
  startTime?: number;
  /** The Amazon Web Services account in which this custom line item will be applied to. */
  accountId?: string;
  /**
   * The computation rule for a specific version of a custom line item, determining how charges are
   * computed and reflected in the bill.
   */
  computationRule?: ComputationRuleCustomLineItemVersionListElement;
  presentationDetails?: PresentationObject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customLineItemVersionListElementSchema: Schema<CustomLineItemVersionListElement> =
  s.object<CustomLineItemVersionListElement>(
    {
      name: s.optional(s.string()),
      chargeDetails: s.optional(s.lazy(() => listCustomLineItemChargeDetailsSchema)),
      currencyCode: s.optional(s.lazy(() => currencyCodeCustomLineItemVersionListElementSchema)),
      description: s.optional(s.string()),
      productCode: s.optional(s.string()),
      billingGroupArn: s.optional(s.string()),
      creationTime: s.optional(s.int()),
      lastModifiedTime: s.optional(s.int()),
      associationSize: s.optional(s.int()),
      startBillingPeriod: s.optional(s.string()),
      endBillingPeriod: s.optional(s.string()),
      arn: s.optional(s.string()),
      startTime: s.optional(s.int()),
      accountId: s.optional(s.string()),
      computationRule: s.optional(s.lazy(() => computationRuleCustomLineItemVersionListElementSchema)),
      presentationDetails: s.optional(s.lazy(() => presentationObjectSchema)),
      _keysMap: {
        name: "Name",
        chargeDetails: "ChargeDetails",
        currencyCode: "CurrencyCode",
        description: "Description",
        productCode: "ProductCode",
        billingGroupArn: "BillingGroupArn",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
        associationSize: "AssociationSize",
        startBillingPeriod: "StartBillingPeriod",
        endBillingPeriod: "EndBillingPeriod",
        arn: "Arn",
        startTime: "StartTime",
        accountId: "AccountId",
        computationRule: "ComputationRule",
        presentationDetails: "PresentationDetails",
      },
    },
    { additionalProperties: s.json() },
  );
