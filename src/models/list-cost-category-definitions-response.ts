import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costCategoryReferenceSchema, type CostCategoryReference } from "./cost-category-reference.js";

export type ListCostCategoryDefinitionsResponse = {
  /**
   * A reference to a cost category that contains enough information to identify the Cost Category.
   */
  costCategoryReferences?: CostCategoryReference[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCostCategoryDefinitionsResponseSchema: Schema<ListCostCategoryDefinitionsResponse> =
  s.object<ListCostCategoryDefinitionsResponse>(
    {
      costCategoryReferences: s.optional(s.array(s.lazy(() => costCategoryReferenceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        costCategoryReferences: "CostCategoryReferences",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
