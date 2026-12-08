import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportStatusSchema, type ExportStatus } from "./export-status.js";
import { exportSchema, type Export } from "./export.js";

export type GetExportResponse = {
  export?: Export;
  exportStatus?: ExportStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExportResponseSchema: Schema<GetExportResponse> = s.object<GetExportResponse>(
  {
    export: s.optional(s.lazy(() => exportSchema)),
    exportStatus: s.optional(s.lazy(() => exportStatusSchema)),
    _keysMap: {
      export: "Export",
      exportStatus: "ExportStatus",
    },
  },
  { additionalProperties: s.json() },
);
