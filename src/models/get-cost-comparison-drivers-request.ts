import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  groupDefinitionAwsCostExplorerServiceOperationsApiSchema,
  type GroupDefinitionAwsCostExplorerServiceOperationsApi,
} from "./group-definition-aws-cost-explorer-service-operations-api.js";

export type GetCostComparisonDriversRequest = {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a specific billing view. The ARN is
   * used to specify which particular billing view you want to interact with or retrieve information
   * from when making API calls related to Amazon Web Services Billing and Cost Management features.
   * The BillingViewArn can be retrieved by calling the ListBillingViews API.
   */
  billingViewArn?: string;
  baselineTimePeriod: DateInterval;
  comparisonTimePeriod: DateInterval;
  /**
   * The cost and usage metric to compare. Valid values are AmortizedCost, BlendedCost,
   * NetAmortizedCost, NetUnblendedCost, NormalizedUsageAmount, UnblendedCost, and UsageQuantity.
   */
  metricForComparison: string;
  filter?: Expression;
  /**
   * You can group results using the attributes DIMENSION, TAG, and COST_CATEGORY. Note that SERVICE
   * and USAGE_TYPE dimensions are automatically included in the cost comparison drivers analysis.
   */
  groupBy?: GroupDefinitionAwsCostExplorerServiceOperationsApi[];
  /** The maximum number of results that are returned for the request. */
  maxResults?: number;
  /** The token to retrieve the next set of paginated results. */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostComparisonDriversRequestSchema: Schema<GetCostComparisonDriversRequest> =
  s.object<GetCostComparisonDriversRequest>(
    {
      billingViewArn: s.optional(s.string()),
      baselineTimePeriod: dateIntervalSchema,
      comparisonTimePeriod: dateIntervalSchema,
      metricForComparison: s.string(),
      filter: s.optional(s.lazy(() => expressionSchema)),
      groupBy: s.optional(s.array(s.lazy(() => groupDefinitionAwsCostExplorerServiceOperationsApiSchema))),
      maxResults: s.optional(s.int()),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        billingViewArn: "BillingViewArn",
        baselineTimePeriod: "BaselineTimePeriod",
        comparisonTimePeriod: "ComparisonTimePeriod",
        metricForComparison: "MetricForComparison",
        filter: "Filter",
        groupBy: "GroupBy",
        maxResults: "MaxResults",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
