import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TimeUnitAwsCostExplorerServiceReportDefinitionApi = {
  Hourly: "HOURLY",
  Daily: "DAILY",
  Monthly: "MONTHLY",
} as const;
export type TimeUnitAwsCostExplorerServiceReportDefinitionApi =
  | (typeof TimeUnitAwsCostExplorerServiceReportDefinitionApi)[keyof typeof TimeUnitAwsCostExplorerServiceReportDefinitionApi]
  | (string & {});

export const timeUnitAwsCostExplorerServiceReportDefinitionApiSchema: EnumSchema<TimeUnitAwsCostExplorerServiceReportDefinitionApi> =
  s.enumOf<TimeUnitAwsCostExplorerServiceReportDefinitionApi>(
    TimeUnitAwsCostExplorerServiceReportDefinitionApi,
  );
