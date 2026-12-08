import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { analysisSummarySchema, type AnalysisSummary } from "./analysis-summary.js";

export type ListCommitmentPurchaseAnalysesResponse = {
  /** The list of analyses. */
  analysisSummaryList?: AnalysisSummary[];
  /** The token to retrieve the next set of results. */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCommitmentPurchaseAnalysesResponseSchema: Schema<ListCommitmentPurchaseAnalysesResponse> =
  s.object<ListCommitmentPurchaseAnalysesResponse>(
    {
      analysisSummaryList: s.optional(s.array(s.lazy(() => analysisSummarySchema))),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        analysisSummaryList: "AnalysisSummaryList",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
