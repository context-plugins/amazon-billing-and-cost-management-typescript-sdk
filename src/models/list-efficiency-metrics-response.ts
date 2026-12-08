import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  efficiencyMetricsByGroupSchema,
  type EfficiencyMetricsByGroup,
} from "./efficiency-metrics-by-group.js";

export type ListEfficiencyMetricsResponse = {
  /**
   * A list of cost efficiency metrics grouped by the specified dimension. Each group contains
   * time-series data points with cost efficiency, potential savings, and optimzable spend for the
   * specified time period.
   */
  efficiencyMetricsByGroup?: EfficiencyMetricsByGroup[];
  /**
   * The token to retrieve the next page of results. When this value is present in the response,
   * additional groups are available. Pass this token in the nextToken parameter of a subsequent
   * request to retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEfficiencyMetricsResponseSchema: Schema<ListEfficiencyMetricsResponse> =
  s.object<ListEfficiencyMetricsResponse>(
    {
      efficiencyMetricsByGroup: s.optional(s.array(s.lazy(() => efficiencyMetricsByGroupSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
