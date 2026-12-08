import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceSourceViewApi = {
  AwsBillingAssociateSourceViews: "AWSBilling.AssociateSourceViews",
} as const;
export type XAmzTargetAwsCostExplorerServiceSourceViewApi =
  | (typeof XAmzTargetAwsCostExplorerServiceSourceViewApi)[keyof typeof XAmzTargetAwsCostExplorerServiceSourceViewApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceSourceViewApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceSourceViewApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceSourceViewApi>(XAmzTargetAwsCostExplorerServiceSourceViewApi);
