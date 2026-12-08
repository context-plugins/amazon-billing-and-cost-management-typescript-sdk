import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingGroupTypeSchema, type BillingGroupType } from "./billing-group-type.js";
import { computationPreferenceSchema, type ComputationPreference } from "./computation-preference.js";
import {
  listBillingGroupAccountGroupingSchema,
  type ListBillingGroupAccountGrouping,
} from "./list-billing-group-account-grouping.js";
import {
  statusBillingGroupListElementSchema,
  type StatusBillingGroupListElement,
} from "./status-billing-group-list-element.js";

export type BillingGroupListElement = {
  /** The name of the billing group. */
  name?: string;
  /** The Amazon Resource Number (ARN) that can be used to uniquely identify the billing group. */
  arn?: string;
  /** The description of the billing group. */
  description?: string;
  /** The account ID that serves as the main account in a billing group. */
  primaryAccountId?: string;
  computationPreference?: ComputationPreference;
  /** The number of accounts in the particular billing group. */
  size?: number;
  /** The time when the billing group was created. */
  creationTime?: number;
  /** The most recent time when the billing group was modified. */
  lastModifiedTime?: number;
  /** The billing group status. Only one of the valid values can be used. */
  status?: StatusBillingGroupListElement;
  /** The reason why the billing group is in its current status. */
  statusReason?: string;
  accountGrouping?: ListBillingGroupAccountGrouping;
  /** The type of billing group. */
  billingGroupType?: BillingGroupType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingGroupListElementSchema: Schema<BillingGroupListElement> =
  s.object<BillingGroupListElement>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
      description: s.optional(s.string()),
      primaryAccountId: s.optional(s.string()),
      computationPreference: s.optional(s.lazy(() => computationPreferenceSchema)),
      size: s.optional(s.int()),
      creationTime: s.optional(s.int()),
      lastModifiedTime: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusBillingGroupListElementSchema)),
      statusReason: s.optional(s.string()),
      accountGrouping: s.optional(s.lazy(() => listBillingGroupAccountGroupingSchema)),
      billingGroupType: s.optional(s.lazy(() => billingGroupTypeSchema)),
      _keysMap: {
        name: "Name",
        arn: "Arn",
        description: "Description",
        primaryAccountId: "PrimaryAccountId",
        computationPreference: "ComputationPreference",
        size: "Size",
        creationTime: "CreationTime",
        lastModifiedTime: "LastModifiedTime",
        status: "Status",
        statusReason: "StatusReason",
        accountGrouping: "AccountGrouping",
        billingGroupType: "BillingGroupType",
      },
    },
    { additionalProperties: s.json() },
  );
