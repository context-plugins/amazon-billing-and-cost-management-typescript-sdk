import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetContractInformation = {
  AwsBillingGetContractInformation: "AWSBilling.GetContractInformation",
} as const;
export type XAmzTargetGetContractInformation =
  | (typeof XAmzTargetGetContractInformation)[keyof typeof XAmzTargetGetContractInformation]
  | (string & {});

export const xAmzTargetGetContractInformationSchema: EnumSchema<XAmzTargetGetContractInformation> =
  s.enumOf<XAmzTargetGetContractInformation>(XAmzTargetGetContractInformation);
