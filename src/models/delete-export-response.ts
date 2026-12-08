import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteExportResponse = {
  /** The Amazon Resource Name (ARN) for this export. */
  exportArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteExportResponseSchema: Schema<DeleteExportResponse> = s.object<DeleteExportResponse>(
  {
    exportArn: s.optional(s.string()),
    _keysMap: {
      exportArn: "ExportArn",
    },
  },
  { additionalProperties: s.json() },
);
