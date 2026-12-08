import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCredits = {
  AwsBillingGetCredits: "AWSBilling.GetCredits",
} as const;
export type XAmzTargetGetCredits =
  | (typeof XAmzTargetGetCredits)[keyof typeof XAmzTargetGetCredits]
  | (string & {});

export const xAmzTargetGetCreditsSchema: EnumSchema<XAmzTargetGetCredits> =
  s.enumOf<XAmzTargetGetCredits>(XAmzTargetGetCredits);
