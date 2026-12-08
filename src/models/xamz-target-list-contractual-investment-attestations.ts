import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContractualInvestmentAttestations = {
  AwsBillingListContractualInvestmentAttestations: "AWSBilling.ListContractualInvestmentAttestations",
} as const;
export type XAmzTargetListContractualInvestmentAttestations =
  | (typeof XAmzTargetListContractualInvestmentAttestations)[keyof typeof XAmzTargetListContractualInvestmentAttestations]
  | (string & {});

export const xAmzTargetListContractualInvestmentAttestationsSchema: EnumSchema<XAmzTargetListContractualInvestmentAttestations> =
  s.enumOf<XAmzTargetListContractualInvestmentAttestations>(XAmzTargetListContractualInvestmentAttestations);
