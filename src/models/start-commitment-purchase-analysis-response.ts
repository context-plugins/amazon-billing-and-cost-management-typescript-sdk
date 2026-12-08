import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartCommitmentPurchaseAnalysisResponse = {
  /** The analysis ID that's associated with the commitment purchase analysis. */
  analysisId: string;
  /** The start time of the analysis. */
  analysisStartedTime: string;
  /** The estimated time for when the analysis will complete. */
  estimatedCompletionTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCommitmentPurchaseAnalysisResponseSchema: Schema<StartCommitmentPurchaseAnalysisResponse> =
  s.object<StartCommitmentPurchaseAnalysisResponse>(
    {
      analysisId: s.string(),
      analysisStartedTime: s.string(),
      estimatedCompletionTime: s.string(),
      _keysMap: {
        analysisId: "AnalysisId",
        analysisStartedTime: "AnalysisStartedTime",
        estimatedCompletionTime: "EstimatedCompletionTime",
      },
    },
    { additionalProperties: s.json() },
  );
