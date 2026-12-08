import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportSchema, type Export } from "./export.js";

export type UpdateExportRequest = {
  /** The Amazon Resource Name (ARN) for this export. */
  exportArn: string;
  export: Export;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateExportRequestSchema: Schema<UpdateExportRequest> = s.object<UpdateExportRequest>(
  {
    exportArn: s.string(),
    export: exportSchema,
    _keysMap: {
      exportArn: "ExportArn",
      export: "Export",
    },
  },
  { additionalProperties: s.json() },
);
