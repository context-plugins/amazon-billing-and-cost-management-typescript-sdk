import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listCustomLineItemChargeDetailsSchema,
  type ListCustomLineItemChargeDetails,
} from "./list-custom-line-item-charge-details.js";

export type UpdateCustomLineItemOutput = {
  /** The ARN of the successfully updated custom line item. */
  arn?: string;
  /** The ARN of the billing group that the custom line item is applied to. */
  billingGroupArn?: string;
  /** The name of the successfully updated custom line item. */
  name?: string;
  /** The description of the successfully updated custom line item. */
  description?: string;
  chargeDetails?: ListCustomLineItemChargeDetails;
  /** The most recent time when the custom line item was modified. */
  lastModifiedTime?: number;
  /** The number of resources that are associated to the custom line item. */
  associationSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCustomLineItemOutputSchema: Schema<UpdateCustomLineItemOutput> =
  s.object<UpdateCustomLineItemOutput>(
    {
      arn: s.optional(s.string()),
      billingGroupArn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      chargeDetails: s.optional(s.lazy(() => listCustomLineItemChargeDetailsSchema)),
      lastModifiedTime: s.optional(s.int()),
      associationSize: s.optional(s.int()),
      _keysMap: {
        arn: "Arn",
        billingGroupArn: "BillingGroupArn",
        name: "Name",
        description: "Description",
        chargeDetails: "ChargeDetails",
        lastModifiedTime: "LastModifiedTime",
        associationSize: "AssociationSize",
      },
    },
    { additionalProperties: s.json() },
  );
