import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRedeemCredits = {
  AwsBillingRedeemCredits: "AWSBilling.RedeemCredits",
} as const;
export type XAmzTargetRedeemCredits =
  | (typeof XAmzTargetRedeemCredits)[keyof typeof XAmzTargetRedeemCredits]
  | (string & {});

export const xAmzTargetRedeemCreditsSchema: EnumSchema<XAmzTargetRedeemCredits> =
  s.enumOf<XAmzTargetRedeemCredits>(XAmzTargetRedeemCredits);
