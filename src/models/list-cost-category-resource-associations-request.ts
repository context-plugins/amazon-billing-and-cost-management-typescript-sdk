import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCostCategoryResourceAssociationsRequest = {
  /** The unique identifier for your cost category. */
  costCategoryArn?: string;
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /** The number of entries a paginated response contains. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCostCategoryResourceAssociationsRequestSchema: Schema<ListCostCategoryResourceAssociationsRequest> =
  s.object<ListCostCategoryResourceAssociationsRequest>(
    {
      costCategoryArn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        costCategoryArn: "CostCategoryArn",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
