import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListBillingGroupsFilter = {
  Active: "ACTIVE",
  PrimaryAccountMissing: "PRIMARY_ACCOUNT_MISSING",
  Pending: "PENDING",
} as const;
export type StatusListBillingGroupsFilter =
  | (typeof StatusListBillingGroupsFilter)[keyof typeof StatusListBillingGroupsFilter]
  | (string & {});

export const statusListBillingGroupsFilterSchema: EnumSchema<StatusListBillingGroupsFilter> =
  s.enumOf<StatusListBillingGroupsFilter>(StatusListBillingGroupsFilter);
