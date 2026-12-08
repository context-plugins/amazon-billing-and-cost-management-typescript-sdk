import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionTypeGetRecommendationResponseSchema,
  type ActionTypeGetRecommendationResponse,
} from "./action-type-get-recommendation-response.js";
import {
  costOptimizationHubResourceDetailsSchema,
  type CostOptimizationHubResourceDetails,
} from "./cost-optimization-hub-resource-details.js";
import { costOptimizationHubTagSchema, type CostOptimizationHubTag } from "./cost-optimization-hub-tag.js";
import { currentResourceTypeSchema, type CurrentResourceType } from "./current-resource-type.js";
import {
  implementationEffortGetRecommendationResponseSchema,
  type ImplementationEffortGetRecommendationResponse,
} from "./implementation-effort-get-recommendation-response.js";
import { recommendedResourceTypeSchema, type RecommendedResourceType } from "./recommended-resource-type.js";
import { sourceSchema, type Source } from "./source.js";

export type GetRecommendationResponse = {
  /** The ID for the recommendation. */
  recommendationId?: string;
  /**
   * The unique identifier for the resource. This is the same as the Amazon Resource Name (ARN), if
   * available.
   */
  resourceId?: string;
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArn?: string;
  /** The account to which the recommendation applies. */
  accountId?: string;
  /** The currency code used for the recommendation. */
  currencyCode?: string;
  /** The lookback period that's used to generate the recommendation. */
  recommendationLookbackPeriodInDays?: number;
  /** The lookback period used to calculate cost impact for a recommendation. */
  costCalculationLookbackPeriodInDays?: number;
  /**
   * The estimated savings percentage relative to the total cost over the cost calculation lookback
   * period.
   */
  estimatedSavingsPercentage?: number;
  /**
   * The estimated savings amount over the lookback period used to calculate cost impact for a
   * recommendation.
   */
  estimatedSavingsOverCostCalculationLookbackPeriod?: number;
  /** The type of resource. */
  currentResourceType?: CurrentResourceType;
  /** The resource type of the recommendation. */
  recommendedResourceType?: RecommendedResourceType;
  /** The Amazon Web Services Region of the resource. */
  region?: string;
  /** The source of the recommendation. */
  source?: Source;
  /** The time when the recommendation was last generated. */
  lastRefreshTimestamp?: Date;
  /** The estimated monthly savings amount for the recommendation. */
  estimatedMonthlySavings?: number;
  /**
   * The estimated monthly cost of the current resource. For Reserved Instances and Savings Plans,
   * it refers to the cost for eligible usage.
   */
  estimatedMonthlyCost?: number;
  /** The effort required to implement the recommendation. */
  implementationEffort?: ImplementationEffortGetRecommendationResponse;
  /** Whether or not implementing the recommendation requires a restart. */
  restartNeeded?: boolean;
  /** The type of action you can take by adopting the recommendation. */
  actionType?: ActionTypeGetRecommendationResponse;
  /** Whether or not implementing the recommendation can be rolled back. */
  rollbackPossible?: boolean;
  /** Exactly one member is set. */
  currentResourceDetails?: CostOptimizationHubResourceDetails;
  /** Exactly one member is set. */
  recommendedResourceDetails?: CostOptimizationHubResourceDetails;
  /** A list of tags associated with the resource for which the recommendation exists. */
  tags?: CostOptimizationHubTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommendationResponseSchema: Schema<GetRecommendationResponse> =
  s.object<GetRecommendationResponse>(
    {
      recommendationId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
      resourceArn: s.optional(s.string()),
      accountId: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      recommendationLookbackPeriodInDays: s.optional(s.int()),
      costCalculationLookbackPeriodInDays: s.optional(s.int()),
      estimatedSavingsPercentage: s.optional(s.float64()),
      estimatedSavingsOverCostCalculationLookbackPeriod: s.optional(s.float64()),
      currentResourceType: s.optional(s.lazy(() => currentResourceTypeSchema)),
      recommendedResourceType: s.optional(s.lazy(() => recommendedResourceTypeSchema)),
      region: s.optional(s.string()),
      source: s.optional(s.lazy(() => sourceSchema)),
      lastRefreshTimestamp: s.optional(s.dateTime()),
      estimatedMonthlySavings: s.optional(s.float64()),
      estimatedMonthlyCost: s.optional(s.float64()),
      implementationEffort: s.optional(s.lazy(() => implementationEffortGetRecommendationResponseSchema)),
      restartNeeded: s.optional(s.boolean()),
      actionType: s.optional(s.lazy(() => actionTypeGetRecommendationResponseSchema)),
      rollbackPossible: s.optional(s.boolean()),
      currentResourceDetails: s.optional(s.lazy(() => costOptimizationHubResourceDetailsSchema)),
      recommendedResourceDetails: s.optional(s.lazy(() => costOptimizationHubResourceDetailsSchema)),
      tags: s.optional(s.array(s.lazy(() => costOptimizationHubTagSchema))),
    },
    { additionalProperties: s.json() },
  );
