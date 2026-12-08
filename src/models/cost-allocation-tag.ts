import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusCostAllocationTagStatusEntrySchema,
  type StatusCostAllocationTagStatusEntry,
} from "./status-cost-allocation-tag-status-entry.js";
import {
  typeAwsCostExplorerServiceTagsApiSchema,
  type TypeAwsCostExplorerServiceTagsApi,
} from "./type-aws-cost-explorer-service-tags-api.js";

export type CostAllocationTag = {
  /** The key for the cost allocation tag. */
  tagKey: string;
  /**
   * The type of cost allocation tag. You can use AWSGenerated or UserDefined type tags.
   * AWSGenerated type tags are tags that Amazon Web Services defines and applies to support Amazon
   * Web Services resources for cost allocation purposes. UserDefined type tags are tags that you
   * define, create, and apply to resources.
   */
  type: TypeAwsCostExplorerServiceTagsApi;
  /** The status of a cost allocation tag. */
  status: StatusCostAllocationTagStatusEntry;
  /** The last date that the tag was either activated or deactivated. */
  lastUpdatedDate?: string;
  /** The last month that the tag was used on an Amazon Web Services resource. */
  lastUsedDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costAllocationTagSchema: Schema<CostAllocationTag> = s.object<CostAllocationTag>(
  {
    tagKey: s.string(),
    type: typeAwsCostExplorerServiceTagsApiSchema,
    status: statusCostAllocationTagStatusEntrySchema,
    lastUpdatedDate: s.optional(s.string()),
    lastUsedDate: s.optional(s.string()),
    _keysMap: {
      tagKey: "TagKey",
      type: "Type",
      status: "Status",
      lastUpdatedDate: "LastUpdatedDate",
      lastUsedDate: "LastUsedDate",
    },
  },
  { additionalProperties: s.json() },
);
