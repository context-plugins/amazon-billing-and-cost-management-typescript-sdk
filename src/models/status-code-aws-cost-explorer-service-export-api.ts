import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status code for the request. */
export const StatusCodeAwsCostExplorerServiceExportApi = {
  Healthy: "HEALTHY",
  Unhealthy: "UNHEALTHY",
} as const;
export type StatusCodeAwsCostExplorerServiceExportApi =
  | (typeof StatusCodeAwsCostExplorerServiceExportApi)[keyof typeof StatusCodeAwsCostExplorerServiceExportApi]
  | (string & {});

export const statusCodeAwsCostExplorerServiceExportApiSchema: EnumSchema<StatusCodeAwsCostExplorerServiceExportApi> =
  s.enumOf<StatusCodeAwsCostExplorerServiceExportApi>(StatusCodeAwsCostExplorerServiceExportApi);
