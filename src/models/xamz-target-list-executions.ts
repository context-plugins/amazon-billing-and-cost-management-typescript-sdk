import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListExecutions = {
  AwsBillingAndCostManagementDataExportsListExecutions:
    "AWSBillingAndCostManagementDataExports.ListExecutions",
} as const;
export type XAmzTargetListExecutions =
  | (typeof XAmzTargetListExecutions)[keyof typeof XAmzTargetListExecutions]
  | (string & {});

export const xAmzTargetListExecutionsSchema: EnumSchema<XAmzTargetListExecutions> =
  s.enumOf<XAmzTargetListExecutions>(XAmzTargetListExecutions);
