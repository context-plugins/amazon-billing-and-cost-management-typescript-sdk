import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceContractApi = {
  AwsBillingAssociateContract: "AWSBilling.AssociateContract",
} as const;
export type XAmzTargetAwsCostExplorerServiceContractApi =
  | (typeof XAmzTargetAwsCostExplorerServiceContractApi)[keyof typeof XAmzTargetAwsCostExplorerServiceContractApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceContractApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceContractApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceContractApi>(XAmzTargetAwsCostExplorerServiceContractApi);
