import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type BillingGroupCostReportResultElement = {
  /** The Amazon Resource Number (ARN) that uniquely identifies the billing group. */
  arn?: string;
  /** The actual Amazon Web Services charges for the billing group. */
  awsCost?: string;
  /**
   * The hypothetical Amazon Web Services charges based on the associated pricing plan of a billing
   * group.
   */
  proformaCost?: string;
  /** The billing group margin. */
  margin?: string;
  /** The percentage of the billing group margin. */
  marginPercentage?: string;
  /** The displayed currency. */
  currency?: string;
  /**
   * The list of key-value pairs that represent the attributes by which the
   * BillingGroupCostReportResults are grouped. For example, if you want the Amazon S3 service-level
   * breakdown of a billing group for November 2023, the attributes list will contain a key-value
   * pair of "PRODUCT_NAME" and "S3" and a key-value pair of "BILLING_PERIOD" and "Nov 2023".
   */
  attributes?: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupCostReportResultElementSchema: Schema<BillingGroupCostReportResultElement> =
  s.object<BillingGroupCostReportResultElement>(
    {
      arn: s.optional(s.string()),
      awsCost: s.optional(s.string()),
      proformaCost: s.optional(s.string()),
      margin: s.optional(s.string()),
      marginPercentage: s.optional(s.string()),
      currency: s.optional(s.string()),
      attributes: s.optional(s.array(s.lazy(() => attributeSchema))),
      _keysMap: {
        arn: "Arn",
        awsCost: "AWSCost",
        proformaCost: "ProformaCost",
        margin: "Margin",
        marginPercentage: "MarginPercentage",
        currency: "Currency",
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
