import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalArtifactSchema, type AdditionalArtifact } from "./additional-artifact.js";
import { additionalSchemaElementSchema, type AdditionalSchemaElement } from "./additional-schema-element.js";
import {
  compressionAwsCostExplorerServiceReportDefinitionApiSchema,
  type CompressionAwsCostExplorerServiceReportDefinitionApi,
} from "./compression-aws-cost-explorer-service-report-definition-api.js";
import {
  formatAwsCostExplorerServiceReportDefinitionApiSchema,
  type FormatAwsCostExplorerServiceReportDefinitionApi,
} from "./format-aws-cost-explorer-service-report-definition-api.js";
import { reportStatusSchema, type ReportStatus } from "./report-status.js";
import { reportVersioningSchema, type ReportVersioning } from "./report-versioning.js";
import { s3RegionSchema, type S3Region } from "./s3-region.js";
import {
  timeUnitAwsCostExplorerServiceReportDefinitionApiSchema,
  type TimeUnitAwsCostExplorerServiceReportDefinitionApi,
} from "./time-unit-aws-cost-explorer-service-report-definition-api.js";

export type ReportDefinition = {
  reportName: string;
  timeUnit: TimeUnitAwsCostExplorerServiceReportDefinitionApi;
  format: FormatAwsCostExplorerServiceReportDefinitionApi;
  compression: CompressionAwsCostExplorerServiceReportDefinitionApi;
  /**
   * A list of strings that indicate additional content that Amazon Web Services includes in the
   * report, such as individual resource IDs.
   */
  additionalSchemaElements: AdditionalSchemaElement[];
  s3Bucket: string;
  s3Prefix: string;
  s3Region: S3Region;
  /** A list of manifests that you want Amazon Web Services to create for this report. */
  additionalArtifacts?: AdditionalArtifact[];
  /**
   * Whether you want Amazon Web Services to update your reports after they have been finalized if
   * Amazon Web Services detects charges related to previous months. These charges can include
   * refunds, credits, or support fees.
   */
  refreshClosedReports?: boolean;
  /**
   * Whether you want Amazon Web Services to overwrite the previous version of each report or to
   * deliver the report in addition to the previous versions.
   */
  reportVersioning?: ReportVersioning;
  /**
   * The Amazon resource name of the billing view. The BillingViewArn is needed to create Amazon Web
   * Services Cost and Usage Report for each billing group maintained in the Amazon Web Services
   * Billing Conductor service. The BillingViewArn for a billing group can be constructed as:
   * arn:aws:billing::payer-account-id:billingview/billing-group-primary-account-id
   */
  billingViewArn?: string;
  reportStatus?: ReportStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportDefinitionSchema: Schema<ReportDefinition> = s.object<ReportDefinition>(
  {
    reportName: s.string(),
    timeUnit: timeUnitAwsCostExplorerServiceReportDefinitionApiSchema,
    format: formatAwsCostExplorerServiceReportDefinitionApiSchema,
    compression: compressionAwsCostExplorerServiceReportDefinitionApiSchema,
    additionalSchemaElements: s.array(s.lazy(() => additionalSchemaElementSchema)),
    s3Bucket: s.string(),
    s3Prefix: s.string(),
    s3Region: s3RegionSchema,
    additionalArtifacts: s.optional(s.array(s.lazy(() => additionalArtifactSchema))),
    refreshClosedReports: s.optional(s.boolean()),
    reportVersioning: s.optional(s.lazy(() => reportVersioningSchema)),
    billingViewArn: s.optional(s.string()),
    reportStatus: s.optional(s.lazy(() => reportStatusSchema)),
    _keysMap: {
      reportName: "ReportName",
      timeUnit: "TimeUnit",
      format: "Format",
      compression: "Compression",
      additionalSchemaElements: "AdditionalSchemaElements",
      s3Bucket: "S3Bucket",
      s3Prefix: "S3Prefix",
      s3Region: "S3Region",
      additionalArtifacts: "AdditionalArtifacts",
      refreshClosedReports: "RefreshClosedReports",
      reportVersioning: "ReportVersioning",
      billingViewArn: "BillingViewArn",
      reportStatus: "ReportStatus",
    },
  },
  { additionalProperties: s.json() },
);
