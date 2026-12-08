import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalySchema, type Anomaly } from "./anomaly.js";

export type GetAnomaliesResponse = {
  /** A list of cost anomalies. */
  anomalies: Anomaly[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnomaliesResponseSchema: Schema<GetAnomaliesResponse> = s.object<GetAnomaliesResponse>(
  {
    anomalies: s.array(s.lazy(() => anomalySchema)),
    nextPageToken: s.optional(s.string()),
    _keysMap: {
      anomalies: "Anomalies",
      nextPageToken: "NextPageToken",
    },
  },
  { additionalProperties: s.json() },
);
