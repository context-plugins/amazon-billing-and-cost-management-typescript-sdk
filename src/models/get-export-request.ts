import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetExportRequest = {
  /** The Amazon Resource Name (ARN) for this export. */
  exportArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getExportRequestSchema: Schema<GetExportRequest> = s.object<GetExportRequest>(
  {
    exportArn: s.string(),
    _keysMap: {
      exportArn: "ExportArn",
    },
  },
  { additionalProperties: s.json() },
);
