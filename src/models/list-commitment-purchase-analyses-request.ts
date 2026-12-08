import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisStatusSchema, type AnalysisStatus } from "./analysis-status.js";

export type ListCommitmentPurchaseAnalysesRequest = {
  /** The status of the analysis. */
  analysisStatus?: AnalysisStatus;
  /** The token to retrieve the next set of results. */
  nextPageToken?: string;
  /** The number of analyses that you want returned in a single response object. */
  pageSize?: number;
  /** The analysis IDs associated with the commitment purchase analyses. */
  analysisIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCommitmentPurchaseAnalysesRequestSchema: Schema<ListCommitmentPurchaseAnalysesRequest> =
  s.object<ListCommitmentPurchaseAnalysesRequest>(
    {
      analysisStatus: s.optional(s.lazy(() => analysisStatusSchema)),
      nextPageToken: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      analysisIds: s.optional(s.array(s.string())),
      _keysMap: {
        analysisStatus: "AnalysisStatus",
        nextPageToken: "NextPageToken",
        pageSize: "PageSize",
        analysisIds: "AnalysisIds",
      },
    },
    { additionalProperties: s.json() },
  );
