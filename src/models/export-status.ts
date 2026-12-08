import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCodeAwsCostExplorerServiceExportApiSchema,
  type StatusCodeAwsCostExplorerServiceExportApi,
} from "./status-code-aws-cost-explorer-service-export-api.js";
import {
  statusReasonAwsCostExplorerServiceExportApiSchema,
  type StatusReasonAwsCostExplorerServiceExportApi,
} from "./status-reason-aws-cost-explorer-service-export-api.js";

export type ExportStatus = {
  /** The status code for the request. */
  statusCode?: StatusCodeAwsCostExplorerServiceExportApi;
  /** The description for the status code. */
  statusReason?: StatusReasonAwsCostExplorerServiceExportApi;
  /** The timestamp of when the export was created. */
  createdAt?: string;
  /** The timestamp of when the export was updated. */
  lastUpdatedAt?: string;
  /** The timestamp of when the export was last generated. */
  lastRefreshedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportStatusSchema: Schema<ExportStatus> = s.object<ExportStatus>(
  {
    statusCode: s.optional(s.lazy(() => statusCodeAwsCostExplorerServiceExportApiSchema)),
    statusReason: s.optional(s.lazy(() => statusReasonAwsCostExplorerServiceExportApiSchema)),
    createdAt: s.optional(s.string()),
    lastUpdatedAt: s.optional(s.string()),
    lastRefreshedAt: s.optional(s.string()),
    _keysMap: {
      statusCode: "StatusCode",
      statusReason: "StatusReason",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
      lastRefreshedAt: "LastRefreshedAt",
    },
  },
  { additionalProperties: s.json() },
);
