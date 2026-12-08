import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisassociateSourceViews = {
  AwsBillingDisassociateSourceViews: "AWSBilling.DisassociateSourceViews",
} as const;
export type XAmzTargetDisassociateSourceViews =
  | (typeof XAmzTargetDisassociateSourceViews)[keyof typeof XAmzTargetDisassociateSourceViews]
  | (string & {});

export const xAmzTargetDisassociateSourceViewsSchema: EnumSchema<XAmzTargetDisassociateSourceViews> =
  s.enumOf<XAmzTargetDisassociateSourceViews>(XAmzTargetDisassociateSourceViews);
