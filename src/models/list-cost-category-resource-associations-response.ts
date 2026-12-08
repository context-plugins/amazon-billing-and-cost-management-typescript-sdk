import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costCategoryResourceAssociationSchema,
  type CostCategoryResourceAssociation,
} from "./cost-category-resource-association.js";

export type ListCostCategoryResourceAssociationsResponse = {
  /**
   * A reference to a cost category association that contains information on an associated resource.
   */
  costCategoryResourceAssociations?: CostCategoryResourceAssociation[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCostCategoryResourceAssociationsResponseSchema: Schema<ListCostCategoryResourceAssociationsResponse> =
  s.object<ListCostCategoryResourceAssociationsResponse>(
    {
      costCategoryResourceAssociations: s.optional(
        s.array(s.lazy(() => costCategoryResourceAssociationSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        costCategoryResourceAssociations: "CostCategoryResourceAssociations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
