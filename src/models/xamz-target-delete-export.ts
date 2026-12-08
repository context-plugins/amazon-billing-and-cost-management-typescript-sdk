import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteExport = {
  AwsBillingAndCostManagementDataExportsDeleteExport: "AWSBillingAndCostManagementDataExports.DeleteExport",
} as const;
export type XAmzTargetDeleteExport =
  | (typeof XAmzTargetDeleteExport)[keyof typeof XAmzTargetDeleteExport]
  | (string & {});

export const xAmzTargetDeleteExportSchema: EnumSchema<XAmzTargetDeleteExport> =
  s.enumOf<XAmzTargetDeleteExport>(XAmzTargetDeleteExport);
