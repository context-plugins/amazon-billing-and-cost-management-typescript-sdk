import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billingGroupTypeListBillingGroupsFilterSchema,
  type BillingGroupTypeListBillingGroupsFilter,
} from "./billing-group-type-list-billing-groups-filter.js";
import {
  billingconductorStringSearchSchema,
  type BillingconductorStringSearch,
} from "./billingconductor-string-search.js";
import {
  statusListBillingGroupsFilterSchema,
  type StatusListBillingGroupsFilter,
} from "./status-list-billing-groups-filter.js";

export type ListBillingGroupsFilter = {
  /** The list of billing group Amazon Resource Names (ARNs) to retrieve information. */
  arns?: string[];
  /** The pricing plan Amazon Resource Names (ARNs) to retrieve information. */
  pricingPlan?: string;
  /** A list of billing groups to retrieve their current status for a specific time range */
  statuses?: StatusListBillingGroupsFilter[];
  /**
   * Specifies if this billing group will automatically associate newly added Amazon Web Services
   * accounts that join your consolidated billing family.
   */
  autoAssociate?: boolean;
  /** A list of primary account IDs to filter the billing groups. */
  primaryAccountIds?: string[];
  /** Filter billing groups by their type. */
  billingGroupTypes?: BillingGroupTypeListBillingGroupsFilter[];
  /** Filter billing groups by their names. */
  names?: BillingconductorStringSearch[];
  /** Filter billing groups by their responsibility transfer ARNs. */
  responsibilityTransferArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingGroupsFilterSchema: Schema<ListBillingGroupsFilter> =
  s.object<ListBillingGroupsFilter>(
    {
      arns: s.optional(s.array(s.string())),
      pricingPlan: s.optional(s.string()),
      statuses: s.optional(s.array(s.lazy(() => statusListBillingGroupsFilterSchema))),
      autoAssociate: s.optional(s.boolean()),
      primaryAccountIds: s.optional(s.array(s.string())),
      billingGroupTypes: s.optional(s.array(s.lazy(() => billingGroupTypeListBillingGroupsFilterSchema))),
      names: s.optional(s.array(s.lazy(() => billingconductorStringSearchSchema))),
      responsibilityTransferArns: s.optional(s.array(s.string())),
      _keysMap: {
        arns: "Arns",
        pricingPlan: "PricingPlan",
        statuses: "Statuses",
        autoAssociate: "AutoAssociate",
        primaryAccountIds: "PrimaryAccountIds",
        billingGroupTypes: "BillingGroupTypes",
        names: "Names",
        responsibilityTransferArns: "ResponsibilityTransferArns",
      },
    },
    { additionalProperties: s.json() },
  );
