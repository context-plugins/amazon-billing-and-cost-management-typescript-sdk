import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportDefinitionSchema, type ReportDefinition } from "./report-definition.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutReportDefinitionRequest = {
  reportDefinition: ReportDefinition;
  /** The tags to be assigned to the report definition resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putReportDefinitionRequestSchema: Schema<PutReportDefinitionRequest> =
  s.object<PutReportDefinitionRequest>(
    {
      reportDefinition: reportDefinitionSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        reportDefinition: "ReportDefinition",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
