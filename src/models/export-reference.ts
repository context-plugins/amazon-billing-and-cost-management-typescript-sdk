import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportStatusSchema, type ExportStatus } from "./export-status.js";

export type ExportReference = {
  /** The Amazon Resource Name (ARN) for this export. */
  exportArn: string;
  /** The name of this specific data export. */
  exportName: string;
  exportStatus: ExportStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportReferenceSchema: Schema<ExportReference> = s.object<ExportReference>(
  {
    exportArn: s.string(),
    exportName: s.string(),
    exportStatus: exportStatusSchema,
    _keysMap: {
      exportArn: "ExportArn",
      exportName: "ExportName",
      exportStatus: "ExportStatus",
    },
  },
  { additionalProperties: s.json() },
);
