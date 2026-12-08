import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reason for the inconsistent state. */
export const ReasonResourcenameconflict = {
  ResourceNameConflict: "RESOURCE_NAME_CONFLICT",
  PricingRuleInPricingPlanConflict: "PRICING_RULE_IN_PRICING_PLAN_CONFLICT",
  PricingPlanAttachedToBillingGroupDeleteConflict: "PRICING_PLAN_ATTACHED_TO_BILLING_GROUP_DELETE_CONFLICT",
  PricingPlanReferencedByPreferenceDeleteConflict: "PRICING_PLAN_REFERENCED_BY_PREFERENCE_DELETE_CONFLICT",
  PricingRuleAttachedToPricingPlanDeleteConflict: "PRICING_RULE_ATTACHED_TO_PRICING_PLAN_DELETE_CONFLICT",
  WriteConflictRetry: "WRITE_CONFLICT_RETRY",
} as const;
export type ReasonResourcenameconflict =
  | (typeof ReasonResourcenameconflict)[keyof typeof ReasonResourcenameconflict]
  | (string & {});

export const reasonResourcenameconflictSchema: EnumSchema<ReasonResourcenameconflict> =
  s.enumOf<ReasonResourcenameconflict>(ReasonResourcenameconflict);
