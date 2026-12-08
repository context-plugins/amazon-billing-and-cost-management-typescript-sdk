import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetExecution = {
  AwsBillingAndCostManagementDataExportsGetExecution: "AWSBillingAndCostManagementDataExports.GetExecution",
} as const;
export type XAmzTargetGetExecution =
  | (typeof XAmzTargetGetExecution)[keyof typeof XAmzTargetGetExecution]
  | (string & {});

export const xAmzTargetGetExecutionSchema: EnumSchema<XAmzTargetGetExecution> =
  s.enumOf<XAmzTargetGetExecution>(XAmzTargetGetExecution);
