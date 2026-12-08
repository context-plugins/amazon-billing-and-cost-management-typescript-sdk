import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEnterpriseSupportChargeSummary = {
  AwsBillingGetEnterpriseSupportChargeSummary: "AWSBilling.GetEnterpriseSupportChargeSummary",
} as const;
export type XAmzTargetGetEnterpriseSupportChargeSummary =
  | (typeof XAmzTargetGetEnterpriseSupportChargeSummary)[keyof typeof XAmzTargetGetEnterpriseSupportChargeSummary]
  | (string & {});

export const xAmzTargetGetEnterpriseSupportChargeSummarySchema: EnumSchema<XAmzTargetGetEnterpriseSupportChargeSummary> =
  s.enumOf<XAmzTargetGetEnterpriseSupportChargeSummary>(XAmzTargetGetEnterpriseSupportChargeSummary);
