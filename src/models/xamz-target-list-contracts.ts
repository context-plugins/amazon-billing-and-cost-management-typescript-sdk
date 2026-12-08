import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListContracts = {
  AwsBillingListContracts: "AWSBilling.ListContracts",
} as const;
export type XAmzTargetListContracts =
  | (typeof XAmzTargetListContracts)[keyof typeof XAmzTargetListContracts]
  | (string & {});

export const xAmzTargetListContractsSchema: EnumSchema<XAmzTargetListContracts> =
  s.enumOf<XAmzTargetListContracts>(XAmzTargetListContracts);
