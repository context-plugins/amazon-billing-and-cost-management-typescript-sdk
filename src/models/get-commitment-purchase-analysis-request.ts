import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCommitmentPurchaseAnalysisRequest = {
  /** The analysis ID that's associated with the commitment purchase analysis. */
  analysisId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCommitmentPurchaseAnalysisRequestSchema: Schema<GetCommitmentPurchaseAnalysisRequest> =
  s.object<GetCommitmentPurchaseAnalysisRequest>(
    {
      analysisId: s.string(),
      _keysMap: {
        analysisId: "AnalysisId",
      },
    },
    { additionalProperties: s.json() },
  );
