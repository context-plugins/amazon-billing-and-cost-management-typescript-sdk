import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { anomalyMonitorSchema, type AnomalyMonitor } from "./anomaly-monitor.js";

export type GetAnomalyMonitorsResponse = {
  /** A list of cost anomaly monitors that includes the detailed metadata for each monitor. */
  anomalyMonitors: AnomalyMonitor[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAnomalyMonitorsResponseSchema: Schema<GetAnomalyMonitorsResponse> =
  s.object<GetAnomalyMonitorsResponse>(
    {
      anomalyMonitors: s.array(s.lazy(() => anomalyMonitorSchema)),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        anomalyMonitors: "AnomalyMonitors",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
