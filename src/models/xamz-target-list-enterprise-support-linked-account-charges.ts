import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListEnterpriseSupportLinkedAccountCharges = {
  AwsBillingListEnterpriseSupportLinkedAccountCharges: "AWSBilling.ListEnterpriseSupportLinkedAccountCharges",
} as const;
export type XAmzTargetListEnterpriseSupportLinkedAccountCharges =
  | (typeof XAmzTargetListEnterpriseSupportLinkedAccountCharges)[keyof typeof XAmzTargetListEnterpriseSupportLinkedAccountCharges]
  | (string & {});

export const xAmzTargetListEnterpriseSupportLinkedAccountChargesSchema: EnumSchema<XAmzTargetListEnterpriseSupportLinkedAccountCharges> =
  s.enumOf<XAmzTargetListEnterpriseSupportLinkedAccountCharges>(
    XAmzTargetListEnterpriseSupportLinkedAccountCharges,
  );
