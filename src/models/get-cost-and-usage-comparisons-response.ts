import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonMetricValueSchema, type ComparisonMetricValue } from "./comparison-metric-value.js";
import { costAndUsageComparisonSchema, type CostAndUsageComparison } from "./cost-and-usage-comparison.js";

export type GetCostAndUsageComparisonsResponse = {
  /**
   * An array of comparison results showing cost and usage metrics between BaselineTimePeriod and
   * ComparisonTimePeriod.
   */
  costAndUsageComparisons?: CostAndUsageComparison[];
  /**
   * A summary of the total cost and usage, comparing amounts between BaselineTimePeriod and
   * ComparisonTimePeriod and their differences. This total represents the aggregate total across
   * all paginated results, if the response spans multiple pages.
   */
  totalCostAndUsage?: Record<string, ComparisonMetricValue>;
  /** The token to retrieve the next set of paginated results. */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostAndUsageComparisonsResponseSchema: Schema<GetCostAndUsageComparisonsResponse> =
  s.object<GetCostAndUsageComparisonsResponse>(
    {
      costAndUsageComparisons: s.optional(s.array(s.lazy(() => costAndUsageComparisonSchema))),
      totalCostAndUsage: s.optional(
        s.record(
          s.string(),
          s.lazy(() => comparisonMetricValueSchema),
        ),
      ),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        costAndUsageComparisons: "CostAndUsageComparisons",
        totalCostAndUsage: "TotalCostAndUsage",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
