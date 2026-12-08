import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FormatAwsCostExplorerServiceReportDefinitionApi = {
  TextORcsv: "textORcsv",
  Parquet: "Parquet",
} as const;
export type FormatAwsCostExplorerServiceReportDefinitionApi =
  | (typeof FormatAwsCostExplorerServiceReportDefinitionApi)[keyof typeof FormatAwsCostExplorerServiceReportDefinitionApi]
  | (string & {});

export const formatAwsCostExplorerServiceReportDefinitionApiSchema: EnumSchema<FormatAwsCostExplorerServiceReportDefinitionApi> =
  s.enumOf<FormatAwsCostExplorerServiceReportDefinitionApi>(FormatAwsCostExplorerServiceReportDefinitionApi);
