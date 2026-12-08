import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateContractualInvestmentAttestation = {
  AwsBillingCreateContractualInvestmentAttestation: "AWSBilling.CreateContractualInvestmentAttestation",
} as const;
export type XAmzTargetCreateContractualInvestmentAttestation =
  | (typeof XAmzTargetCreateContractualInvestmentAttestation)[keyof typeof XAmzTargetCreateContractualInvestmentAttestation]
  | (string & {});

export const xAmzTargetCreateContractualInvestmentAttestationSchema: EnumSchema<XAmzTargetCreateContractualInvestmentAttestation> =
  s.enumOf<XAmzTargetCreateContractualInvestmentAttestation>(
    XAmzTargetCreateContractualInvestmentAttestation,
  );
