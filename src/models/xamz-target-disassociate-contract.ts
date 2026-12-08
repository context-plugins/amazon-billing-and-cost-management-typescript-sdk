import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateContract = {
  AwsBillingDisassociateContract: "AWSBilling.DisassociateContract",
} as const;
export type XAmzTargetDisassociateContract =
  | (typeof XAmzTargetDisassociateContract)[keyof typeof XAmzTargetDisassociateContract]
  | (string & {});

export const xAmzTargetDisassociateContractSchema: EnumSchema<XAmzTargetDisassociateContract> =
  s.enumOf<XAmzTargetDisassociateContract>(XAmzTargetDisassociateContract);
