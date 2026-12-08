import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportDefinitionSchema, type ReportDefinition } from "./report-definition.js";

export type ModifyReportDefinitionRequest = {
  reportName: string;
  reportDefinition: ReportDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyReportDefinitionRequestSchema: Schema<ModifyReportDefinitionRequest> =
  s.object<ModifyReportDefinitionRequest>(
    {
      reportName: s.string(),
      reportDefinition: reportDefinitionSchema,
      _keysMap: {
        reportName: "ReportName",
        reportDefinition: "ReportDefinition",
      },
    },
    { additionalProperties: s.json() },
  );
