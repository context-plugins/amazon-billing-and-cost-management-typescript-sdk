import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteExportRequest = {
  /** The Amazon Resource Name (ARN) for this export. */
  exportArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteExportRequestSchema: Schema<DeleteExportRequest> = s.object<DeleteExportRequest>(
  {
    exportArn: s.string(),
    _keysMap: {
      exportArn: "ExportArn",
    },
  },
  { additionalProperties: s.json() },
);
