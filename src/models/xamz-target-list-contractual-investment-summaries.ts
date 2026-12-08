import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContractualInvestmentSummaries = {
  AwsBillingListContractualInvestmentSummaries: "AWSBilling.ListContractualInvestmentSummaries",
} as const;
export type XAmzTargetListContractualInvestmentSummaries =
  | (typeof XAmzTargetListContractualInvestmentSummaries)[keyof typeof XAmzTargetListContractualInvestmentSummaries]
  | (string & {});

export const xAmzTargetListContractualInvestmentSummariesSchema: EnumSchema<XAmzTargetListContractualInvestmentSummaries> =
  s.enumOf<XAmzTargetListContractualInvestmentSummaries>(XAmzTargetListContractualInvestmentSummaries);
