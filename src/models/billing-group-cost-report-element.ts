import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingGroupCostReportElement = {
  /** The Amazon Resource Name (ARN) of a billing group. */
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
  /** The percentage of billing group margin. */
  marginPercentage?: string;
  /** The displayed currency. */
  currency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupCostReportElementSchema: Schema<BillingGroupCostReportElement> =
  s.object<BillingGroupCostReportElement>(
    {
      arn: s.optional(s.string()),
      awsCost: s.optional(s.string()),
      proformaCost: s.optional(s.string()),
      margin: s.optional(s.string()),
      marginPercentage: s.optional(s.string()),
      currency: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        awsCost: "AWSCost",
        proformaCost: "ProformaCost",
        margin: "Margin",
        marginPercentage: "MarginPercentage",
        currency: "Currency",
      },
    },
    { additionalProperties: s.json() },
  );
