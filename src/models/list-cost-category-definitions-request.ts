import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCostCategoryDefinitionsRequest = {
  /** The date when the cost category was effective. */
  effectiveOn?: string;
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /** The number of entries a paginated response contains. */
  maxResults?: number;
  /**
   * Filter cost category definitions that are supported by given resource types based on the latest
   * version. If the filter is present, the result only includes Cost Categories that supports input
   * resource type. If the filter isn't provided, no filtering is applied. The valid values are
   * billing:rispgroupsharing, billing:billingview, and billing:creditsharing.
   */
  supportedResourceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCostCategoryDefinitionsRequestSchema: Schema<ListCostCategoryDefinitionsRequest> =
  s.object<ListCostCategoryDefinitionsRequest>(
    {
      effectiveOn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      supportedResourceTypes: s.optional(s.array(s.string())),
      _keysMap: {
        effectiveOn: "EffectiveOn",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        supportedResourceTypes: "SupportedResourceTypes",
      },
    },
    { additionalProperties: s.json() },
  );
