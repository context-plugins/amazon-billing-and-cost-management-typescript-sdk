import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAnomalyMonitorsRequest = {
  /** A list of cost anomaly monitor ARNs. */
  monitorArnList?: string[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** The number of entries that a paginated response contains. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnomalyMonitorsRequestSchema: Schema<GetAnomalyMonitorsRequest> =
  s.object<GetAnomalyMonitorsRequest>(
    {
      monitorArnList: s.optional(s.array(s.string())),
      nextPageToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        monitorArnList: "MonitorArnList",
        nextPageToken: "NextPageToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
