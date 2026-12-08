import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContractualInvestments = {
  AwsBillingListContractualInvestments: "AWSBilling.ListContractualInvestments",
} as const;
export type XAmzTargetListContractualInvestments =
  | (typeof XAmzTargetListContractualInvestments)[keyof typeof XAmzTargetListContractualInvestments]
  | (string & {});

export const xAmzTargetListContractualInvestmentsSchema: EnumSchema<XAmzTargetListContractualInvestments> =
  s.enumOf<XAmzTargetListContractualInvestments>(XAmzTargetListContractualInvestments);
