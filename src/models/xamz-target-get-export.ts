import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetExport = {
  AwsBillingAndCostManagementDataExportsGetExport: "AWSBillingAndCostManagementDataExports.GetExport",
} as const;
export type XAmzTargetGetExport =
  | (typeof XAmzTargetGetExport)[keyof typeof XAmzTargetGetExport]
  | (string & {});

export const xAmzTargetGetExportSchema: EnumSchema<XAmzTargetGetExport> =
  s.enumOf<XAmzTargetGetExport>(XAmzTargetGetExport);
