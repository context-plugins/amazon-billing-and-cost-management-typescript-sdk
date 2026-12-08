import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionTypeFilterSchema, type ActionTypeFilter } from "./action-type-filter.js";
import { costOptimizationHubTagSchema, type CostOptimizationHubTag } from "./cost-optimization-hub-tag.js";
import { implementationEffortSchema, type ImplementationEffort } from "./implementation-effort.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type Filter = {
  /** Whether or not implementing the recommendation requires a restart. */
  restartNeeded?: boolean;
  /** Whether or not implementing the recommendation can be rolled back. */
  rollbackPossible?: boolean;
  /** The effort required to implement the recommendation. */
  implementationEfforts?: ImplementationEffort[];
  /** The account to which the recommendation applies. */
  accountIds?: string[];
  /** The Amazon Web Services Region of the resource. */
  regions?: string[];
  /** The resource type of the recommendation. */
  resourceTypes?: ResourceType[];
  /** The type of action you can take by adopting the recommendation. */
  actionTypes?: ActionTypeFilter[];
  /** A list of tags assigned to the recommendation. */
  tags?: CostOptimizationHubTag[];
  /** The resource ID of the recommendation. */
  resourceIds?: string[];
  /** The Amazon Resource Name (ARN) of the recommendation. */
  resourceArns?: string[];
  /** The IDs for the recommendations. */
  recommendationIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    restartNeeded: s.optional(s.boolean()),
    rollbackPossible: s.optional(s.boolean()),
    implementationEfforts: s.optional(s.array(s.lazy(() => implementationEffortSchema))),
    accountIds: s.optional(s.array(s.string())),
    regions: s.optional(s.array(s.string())),
    resourceTypes: s.optional(s.array(s.lazy(() => resourceTypeSchema))),
    actionTypes: s.optional(s.array(s.lazy(() => actionTypeFilterSchema))),
    tags: s.optional(s.array(s.lazy(() => costOptimizationHubTagSchema))),
    resourceIds: s.optional(s.array(s.string())),
    resourceArns: s.optional(s.array(s.string())),
    recommendationIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
