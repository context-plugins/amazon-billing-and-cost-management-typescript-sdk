import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  granularityGetCostAndUsageWithResourcesRequestSchema,
  type GranularityGetCostAndUsageWithResourcesRequest,
} from "./granularity-get-cost-and-usage-with-resources-request.js";
import { groupDefinitionSchema, type GroupDefinition } from "./group-definition.js";

export type GetCostAndUsageWithResourcesRequest = {
  timePeriod: DateInterval;
  /**
   * Sets the Amazon Web Services cost granularity to MONTHLY, DAILY, or HOURLY. If Granularity
   * isn't set, the response object doesn't include the Granularity, MONTHLY, DAILY, or HOURLY.
   */
  granularity: GranularityGetCostAndUsageWithResourcesRequest;
  filter: Expression;
  /**
   * Which metrics are returned in the query. For more information about blended and unblended
   * rates, see Why does the "blended" annotation appear on some line items in my bill?. Valid
   * values are AmortizedCost, BlendedCost, NetAmortizedCost, NetUnblendedCost,
   * NormalizedUsageAmount, UnblendedCost, and UsageQuantity. If you return the UsageQuantity
   * metric, the service aggregates all usage numbers without taking the units into account. For
   * example, if you aggregate usageQuantity across all of Amazon EC2, the results aren't meaningful
   * because Amazon EC2 compute hours and data transfer are measured in d
   */
  metrics?: string[];
  /**
   * You can group Amazon Web Services costs using up to two different groups: DIMENSION, TAG,
   * COST_CATEGORY, and PRODUCT_ATTRIBUTE. PRODUCT_ATTRIBUTE groups work the same way as in
   * GetCostAndUsage. A PRODUCT_ATTRIBUTE group or a ProductAttributes filter doesn't meet the
   * requirement to group by or filter by a ResourceId.
   */
  groupBy?: GroupDefinition[];
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a specific billing view. The ARN is
   * used to specify which particular billing view you want to interact with or retrieve information
   * from when making API calls related to Amazon Web Services Billing and Cost Management features.
   * The BillingViewArn can be retrieved by calling the ListBillingViews API.
   */
  billingViewArn?: string;
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostAndUsageWithResourcesRequestSchema: Schema<GetCostAndUsageWithResourcesRequest> =
  s.object<GetCostAndUsageWithResourcesRequest>(
    {
      timePeriod: dateIntervalSchema,
      granularity: granularityGetCostAndUsageWithResourcesRequestSchema,
      filter: expressionSchema,
      metrics: s.optional(s.array(s.string())),
      groupBy: s.optional(s.array(s.lazy(() => groupDefinitionSchema))),
      billingViewArn: s.optional(s.string()),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        timePeriod: "TimePeriod",
        granularity: "Granularity",
        filter: "Filter",
        metrics: "Metrics",
        groupBy: "GroupBy",
        billingViewArn: "BillingViewArn",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
