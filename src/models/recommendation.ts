import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costOptimizationHubTagSchema, type CostOptimizationHubTag } from "./cost-optimization-hub-tag.js";
import { sourceSchema, type Source } from "./source.js";

export type Recommendation = {
  /** The ID for the recommendation. */
  recommendationId?: string;
  /** The account to which the recommendation applies. */
  accountId?: string;
  /** The Amazon Web Services Region of the resource. */
  region?: string;
  /** The resource ID for the recommendation. */
  resourceId?: string;
  /** The Amazon Resource Name (ARN) for the recommendation. */
  resourceArn?: string;
  /** The current resource type. */
  currentResourceType?: string;
  /** The recommended resource type. */
  recommendedResourceType?: string;
  /** The estimated monthly savings amount for the recommendation. */
  estimatedMonthlySavings?: number;
  /**
   * The estimated savings percentage relative to the total cost over the cost calculation lookback
   * period.
   */
  estimatedSavingsPercentage?: number;
  /**
   * The estimated monthly cost of the current resource. For Reserved Instances and Savings Plans,
   * it refers to the cost for eligible usage.
   */
  estimatedMonthlyCost?: number;
  /** The currency code used for the recommendation. */
  currencyCode?: string;
  /** The effort required to implement the recommendation. */
  implementationEffort?: string;
  /** Whether or not implementing the recommendation requires a restart. */
  restartNeeded?: boolean;
  /** The type of tasks that can be carried out by this action. */
  actionType?: string;
  /** Whether or not implementing the recommendation can be rolled back. */
  rollbackPossible?: boolean;
  /** Describes the current resource. */
  currentResourceSummary?: string;
  /** Describes the recommended resource. */
  recommendedResourceSummary?: string;
  /** The time when the recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /** The lookback period that's used to generate the recommendation. */
  recommendationLookbackPeriodInDays?: number;
  /** The source of the recommendation. */
  source?: Source;
  /** A list of tags assigned to the recommendation. */
  tags?: CostOptimizationHubTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSchema: Schema<Recommendation> = s.object<Recommendation>(
  {
    recommendationId: s.optional(s.string()),
    accountId: s.optional(s.string()),
    region: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    currentResourceType: s.optional(s.string()),
    recommendedResourceType: s.optional(s.string()),
    estimatedMonthlySavings: s.optional(s.float64()),
    estimatedSavingsPercentage: s.optional(s.float64()),
    estimatedMonthlyCost: s.optional(s.float64()),
    currencyCode: s.optional(s.string()),
    implementationEffort: s.optional(s.string()),
    restartNeeded: s.optional(s.boolean()),
    actionType: s.optional(s.string()),
    rollbackPossible: s.optional(s.boolean()),
    currentResourceSummary: s.optional(s.string()),
    recommendedResourceSummary: s.optional(s.string()),
    lastRefreshTimestamp: s.optional(s.dateTime()),
    recommendationLookbackPeriodInDays: s.optional(s.int()),
    source: s.optional(s.lazy(() => sourceSchema)),
    tags: s.optional(s.array(s.lazy(() => costOptimizationHubTagSchema))),
  },
  { additionalProperties: s.json() },
);
