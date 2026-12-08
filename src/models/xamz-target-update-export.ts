import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateExport = {
  AwsBillingAndCostManagementDataExportsUpdateExport: "AWSBillingAndCostManagementDataExports.UpdateExport",
} as const;
export type XAmzTargetUpdateExport =
  | (typeof XAmzTargetUpdateExport)[keyof typeof XAmzTargetUpdateExport]
  | (string & {});

export const xAmzTargetUpdateExportSchema: EnumSchema<XAmzTargetUpdateExport> =
  s.enumOf<XAmzTargetUpdateExport>(XAmzTargetUpdateExport);
