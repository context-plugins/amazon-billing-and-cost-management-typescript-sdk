import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDashboard = {
  AwsbcmDashboardsServiceDeleteDashboard: "AWSBCMDashboardsService.DeleteDashboard",
} as const;
export type XAmzTargetDeleteDashboard =
  | (typeof XAmzTargetDeleteDashboard)[keyof typeof XAmzTargetDeleteDashboard]
  | (string & {});

export const xAmzTargetDeleteDashboardSchema: EnumSchema<XAmzTargetDeleteDashboard> =
  s.enumOf<XAmzTargetDeleteDashboard>(XAmzTargetDeleteDashboard);
