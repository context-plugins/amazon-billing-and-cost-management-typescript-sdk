import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetEnterpriseSupportContractDetails = {
  AwsBillingGetEnterpriseSupportContractDetails: "AWSBilling.GetEnterpriseSupportContractDetails",
} as const;
export type XAmzTargetGetEnterpriseSupportContractDetails =
  | (typeof XAmzTargetGetEnterpriseSupportContractDetails)[keyof typeof XAmzTargetGetEnterpriseSupportContractDetails]
  | (string & {});

export const xAmzTargetGetEnterpriseSupportContractDetailsSchema: EnumSchema<XAmzTargetGetEnterpriseSupportContractDetails> =
  s.enumOf<XAmzTargetGetEnterpriseSupportContractDetails>(XAmzTargetGetEnterpriseSupportContractDetails);
