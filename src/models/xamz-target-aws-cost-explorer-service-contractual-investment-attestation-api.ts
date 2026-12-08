import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi = {
  AwsBillingCancelContractualInvestmentAttestation: "AWSBilling.CancelContractualInvestmentAttestation",
} as const;
export type XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi =
  | (typeof XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi)[keyof typeof XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi>(
    XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi,
  );
