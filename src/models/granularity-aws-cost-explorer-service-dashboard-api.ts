import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The granularity of the retrieved data: HOURLY, DAILY, or MONTHLY. */
export const GranularityAwsCostExplorerServiceDashboardApi = {
  Hourly: "HOURLY",
  Daily: "DAILY",
  Monthly: "MONTHLY",
} as const;
export type GranularityAwsCostExplorerServiceDashboardApi =
  | (typeof GranularityAwsCostExplorerServiceDashboardApi)[keyof typeof GranularityAwsCostExplorerServiceDashboardApi]
  | (string & {});

export const granularityAwsCostExplorerServiceDashboardApiSchema: EnumSchema<GranularityAwsCostExplorerServiceDashboardApi> =
  s.enumOf<GranularityAwsCostExplorerServiceDashboardApi>(GranularityAwsCostExplorerServiceDashboardApi);
