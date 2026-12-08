import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisStatusSchema, type AnalysisStatus } from "./analysis-status.js";
import {
  commitmentPurchaseAnalysisConfigurationSchema,
  type CommitmentPurchaseAnalysisConfiguration,
} from "./commitment-purchase-analysis-configuration.js";
import {
  errorCodeAwsCostExplorerServiceOperationsApiSchema,
  type ErrorCodeAwsCostExplorerServiceOperationsApi,
} from "./error-code-aws-cost-explorer-service-operations-api.js";

export type AnalysisSummary = {
  /** The estimated time for when the analysis will complete. */
  estimatedCompletionTime?: string;
  /** The completion time of the analysis. */
  analysisCompletionTime?: string;
  /** The start time of the analysis. */
  analysisStartedTime?: string;
  /** The status of the analysis. */
  analysisStatus?: AnalysisStatus;
  /** The error code used for the analysis. */
  errorCode?: ErrorCodeAwsCostExplorerServiceOperationsApi;
  /** The analysis ID that's associated with the commitment purchase analysis. */
  analysisId?: string;
  commitmentPurchaseAnalysisConfiguration?: CommitmentPurchaseAnalysisConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisSummarySchema: Schema<AnalysisSummary> = s.object<AnalysisSummary>(
  {
    estimatedCompletionTime: s.optional(s.string()),
    analysisCompletionTime: s.optional(s.string()),
    analysisStartedTime: s.optional(s.string()),
    analysisStatus: s.optional(s.lazy(() => analysisStatusSchema)),
    errorCode: s.optional(s.lazy(() => errorCodeAwsCostExplorerServiceOperationsApiSchema)),
    analysisId: s.optional(s.string()),
    commitmentPurchaseAnalysisConfiguration: s.optional(
      s.lazy(() => commitmentPurchaseAnalysisConfigurationSchema),
    ),
    _keysMap: {
      estimatedCompletionTime: "EstimatedCompletionTime",
      analysisCompletionTime: "AnalysisCompletionTime",
      analysisStartedTime: "AnalysisStartedTime",
      analysisStatus: "AnalysisStatus",
      errorCode: "ErrorCode",
      analysisId: "AnalysisId",
      commitmentPurchaseAnalysisConfiguration: "CommitmentPurchaseAnalysisConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
