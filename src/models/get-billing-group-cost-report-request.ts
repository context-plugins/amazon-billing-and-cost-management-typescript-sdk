import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billingPeriodRangeSchema, type BillingPeriodRange } from "./billing-period-range.js";
import { groupBySchema, type GroupBy } from "./group-by.js";

export type GetBillingGroupCostReportRequest = {
  /** The Amazon Resource Number (ARN) that uniquely identifies the billing group. */
  arn: string;
  billingPeriodRange?: BillingPeriodRange;
  /**
   * A list of strings that specify the attributes that are used to break down costs in the margin
   * summary reports for the billing group. For example, you can view your costs by the Amazon Web
   * Services service name or the billing period.
   */
  groupBy?: GroupBy[];
  /** The maximum number of margin summary reports to retrieve. */
  maxResults?: number;
  /** The pagination token used on subsequent calls to get reports. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillingGroupCostReportRequestSchema: Schema<GetBillingGroupCostReportRequest> =
  s.object<GetBillingGroupCostReportRequest>(
    {
      arn: s.string(),
      billingPeriodRange: s.optional(s.lazy(() => billingPeriodRangeSchema)),
      groupBy: s.optional(s.array(s.lazy(() => groupBySchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        billingPeriodRange: "BillingPeriodRange",
        groupBy: "GroupBy",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
