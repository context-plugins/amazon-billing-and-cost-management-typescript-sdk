import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import { granularitySchema, type Granularity } from "./granularity.js";
import { groupDefinitionSchema, type GroupDefinition } from "./group-definition.js";

export type GetCostAndUsageRequest = {
  timePeriod: DateInterval;
  /**
   * Sets the Amazon Web Services cost granularity to MONTHLY or DAILY, or HOURLY. If Granularity
   * isn't set, the response object doesn't include the Granularity, either MONTHLY or DAILY, or
   * HOURLY.
   */
  granularity: Granularity;
  filter?: Expression;
  /**
   * Which metrics are returned in the query. For more information about blended and unblended
   * rates, see Why does the "blended" annotation appear on some line items in my bill?. Valid
   * values are AmortizedCost, BlendedCost, NetAmortizedCost, NetUnblendedCost,
   * NormalizedUsageAmount, UnblendedCost, and UsageQuantity. If you return the UsageQuantity
   * metric, the service aggregates all usage numbers without taking into account the units. For
   * example, if you aggregate usageQuantity across all of Amazon EC2, the results aren't meaningful
   * because Amazon EC2 compute hours and data transfer are measured in d
   */
  metrics: string[];
  /**
   * You can group Amazon Web Services costs using up to two different groups, either dimensions,
   * tag keys, cost categories, product attributes, or any two group by types. Valid values for the
   * DIMENSION type are AZ, INSTANCE_TYPE, LEGAL_ENTITY_NAME, INVOICING_ENTITY, LINKED_ACCOUNT,
   * OPERATION, PLATFORM, PURCHASE_TYPE, SERVICE, TENANCY, RECORD_TYPE, and USAGE_TYPE. When you
   * group by the TAG type and include a valid tag key, you get all tag values, including empty
   * strings. To group by the PRODUCT_ATTRIBUTE type, set Key to a product attribute key, such as
   * model. For the keys of each supported service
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

export const getCostAndUsageRequestSchema: Schema<GetCostAndUsageRequest> = s.object<GetCostAndUsageRequest>(
  {
    timePeriod: dateIntervalSchema,
    granularity: granularitySchema,
    filter: s.optional(s.lazy(() => expressionSchema)),
    metrics: s.array(s.string()),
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
