import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CompressionAwsCostExplorerServiceReportDefinitionApi = {
  Zip: "ZIP",
  Gzip: "GZIP",
  Parquet: "Parquet",
} as const;
export type CompressionAwsCostExplorerServiceReportDefinitionApi =
  | (typeof CompressionAwsCostExplorerServiceReportDefinitionApi)[keyof typeof CompressionAwsCostExplorerServiceReportDefinitionApi]
  | (string & {});

export const compressionAwsCostExplorerServiceReportDefinitionApiSchema: EnumSchema<CompressionAwsCostExplorerServiceReportDefinitionApi> =
  s.enumOf<CompressionAwsCostExplorerServiceReportDefinitionApi>(
    CompressionAwsCostExplorerServiceReportDefinitionApi,
  );
