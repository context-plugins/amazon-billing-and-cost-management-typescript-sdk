import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListBusinessSupportAccountCharges = {
  AwsBillingListBusinessSupportAccountCharges: "AWSBilling.ListBusinessSupportAccountCharges",
} as const;
export type XAmzTargetListBusinessSupportAccountCharges =
  | (typeof XAmzTargetListBusinessSupportAccountCharges)[keyof typeof XAmzTargetListBusinessSupportAccountCharges]
  | (string & {});

export const xAmzTargetListBusinessSupportAccountChargesSchema: EnumSchema<XAmzTargetListBusinessSupportAccountCharges> =
  s.enumOf<XAmzTargetListBusinessSupportAccountCharges>(XAmzTargetListBusinessSupportAccountCharges);
