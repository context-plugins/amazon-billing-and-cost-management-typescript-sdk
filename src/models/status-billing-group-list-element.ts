import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The billing group status. Only one of the valid values can be used. */
export const StatusBillingGroupListElement = {
  Active: "ACTIVE",
  PrimaryAccountMissing: "PRIMARY_ACCOUNT_MISSING",
  Pending: "PENDING",
} as const;
export type StatusBillingGroupListElement =
  | (typeof StatusBillingGroupListElement)[keyof typeof StatusBillingGroupListElement]
  | (string & {});

export const statusBillingGroupListElementSchema: EnumSchema<StatusBillingGroupListElement> =
  s.enumOf<StatusBillingGroupListElement>(StatusBillingGroupListElement);
