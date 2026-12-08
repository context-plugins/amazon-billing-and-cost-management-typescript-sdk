import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteReportDefinitionRequest = {
  /**
   * The name of the report that you want to delete. The name must be unique, is case sensitive, and
   * can't include spaces.
   */
  reportName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReportDefinitionRequestSchema: Schema<DeleteReportDefinitionRequest> =
  s.object<DeleteReportDefinitionRequest>(
    {
      reportName: s.string(),
      _keysMap: {
        reportName: "ReportName",
      },
    },
    { additionalProperties: s.json() },
  );
