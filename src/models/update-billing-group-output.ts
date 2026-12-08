import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusActiveSchema, type StatusActive } from "./status-active.js";
import {
  updateBillingGroupAccountGroupingSchema,
  type UpdateBillingGroupAccountGrouping,
} from "./update-billing-group-account-grouping.js";

export type UpdateBillingGroupOutput = {
  /** The Amazon Resource Name (ARN) of the billing group that was updated. */
  arn?: string;
  /** The name of the billing group. The names must be unique to each billing group. */
  name?: string;
  /** A description of the billing group. */
  description?: string;
  /** The account ID that serves as the main account in a billing group. */
  primaryAccountId?: string;
  /**
   * The Amazon Resource Name (ARN) of the pricing plan to compute Amazon Web Services charges for
   * the billing group.
   */
  pricingPlanArn?: string;
  /** The number of accounts in the particular billing group. */
  size?: number;
  /** The most recent time when the billing group was modified. */
  lastModifiedTime?: number;
  /** The status of the billing group. Only one of the valid values can be used. */
  status?: StatusActive;
  /** The reason why the billing group is in its current status. */
  statusReason?: string;
  accountGrouping?: UpdateBillingGroupAccountGrouping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillingGroupOutputSchema: Schema<UpdateBillingGroupOutput> =
  s.object<UpdateBillingGroupOutput>(
    {
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      primaryAccountId: s.optional(s.string()),
      pricingPlanArn: s.optional(s.string()),
      size: s.optional(s.int()),
      lastModifiedTime: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusActiveSchema)),
      statusReason: s.optional(s.string()),
      accountGrouping: s.optional(s.lazy(() => updateBillingGroupAccountGroupingSchema)),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        description: "Description",
        primaryAccountId: "PrimaryAccountId",
        pricingPlanArn: "PricingPlanArn",
        size: "Size",
        lastModifiedTime: "LastModifiedTime",
        status: "Status",
        statusReason: "StatusReason",
        accountGrouping: "AccountGrouping",
      },
    },
    { additionalProperties: s.json() },
  );
