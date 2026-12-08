import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisDetailsSchema, type AnalysisDetails } from "./analysis-details.js";
import { analysisStatusSchema, type AnalysisStatus } from "./analysis-status.js";
import {
  commitmentPurchaseAnalysisConfigurationSchema,
  type CommitmentPurchaseAnalysisConfiguration,
} from "./commitment-purchase-analysis-configuration.js";
import {
  errorCodeAwsCostExplorerServiceOperationsApiSchema,
  type ErrorCodeAwsCostExplorerServiceOperationsApi,
} from "./error-code-aws-cost-explorer-service-operations-api.js";

export type GetCommitmentPurchaseAnalysisResponse = {
  /** The estimated time for when the analysis will complete. */
  estimatedCompletionTime: string;
  /** The completion time of the analysis. */
  analysisCompletionTime?: string;
  /** The start time of the analysis. */
  analysisStartedTime: string;
  /** The analysis ID that's associated with the commitment purchase analysis. */
  analysisId: string;
  /** The status of the analysis. */
  analysisStatus: AnalysisStatus;
  /** The error code used for the analysis. */
  errorCode?: ErrorCodeAwsCostExplorerServiceOperationsApi;
  analysisDetails?: AnalysisDetails;
  commitmentPurchaseAnalysisConfiguration: CommitmentPurchaseAnalysisConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommitmentPurchaseAnalysisResponseSchema: Schema<GetCommitmentPurchaseAnalysisResponse> =
  s.object<GetCommitmentPurchaseAnalysisResponse>(
    {
      estimatedCompletionTime: s.string(),
      analysisCompletionTime: s.optional(s.string()),
      analysisStartedTime: s.string(),
      analysisId: s.string(),
      analysisStatus: analysisStatusSchema,
      errorCode: s.optional(s.lazy(() => errorCodeAwsCostExplorerServiceOperationsApiSchema)),
      analysisDetails: s.optional(s.lazy(() => analysisDetailsSchema)),
      commitmentPurchaseAnalysisConfiguration: commitmentPurchaseAnalysisConfigurationSchema,
      _keysMap: {
        estimatedCompletionTime: "EstimatedCompletionTime",
        analysisCompletionTime: "AnalysisCompletionTime",
        analysisStartedTime: "AnalysisStartedTime",
        analysisId: "AnalysisId",
        analysisStatus: "AnalysisStatus",
        errorCode: "ErrorCode",
        analysisDetails: "AnalysisDetails",
        commitmentPurchaseAnalysisConfiguration: "CommitmentPurchaseAnalysisConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
