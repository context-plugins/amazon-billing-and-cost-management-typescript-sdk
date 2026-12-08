import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportDefinitionSchema, type ReportDefinition } from "./report-definition.js";

export type DescribeReportDefinitionsResponse = {
  /** An Amazon Web Services Cost and Usage Report list owned by the account. */
  reportDefinitions?: ReportDefinition[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReportDefinitionsResponseSchema: Schema<DescribeReportDefinitionsResponse> =
  s.object<DescribeReportDefinitionsResponse>(
    {
      reportDefinitions: s.optional(s.array(s.lazy(() => reportDefinitionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        reportDefinitions: "ReportDefinitions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
