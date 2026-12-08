import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCostCategoriesResponse = {
  /**
   * If the number of objects that are still available for retrieval exceeds the quota, Amazon Web
   * Services returns a NextPageToken value in the response. To retrieve the next batch of objects,
   * provide the marker from the prior call in your next request.
   */
  nextPageToken?: string;
  /** The names of the cost categories. */
  costCategoryNames?: string[];
  /**
   * The cost category values. If the CostCategoryName key isn't specified in the request, the
   * CostCategoryValues fields aren't returned.
   */
  costCategoryValues?: string[];
  /** The number of objects that are returned. */
  returnSize: number;
  /** The total number of objects. */
  totalSize: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCostCategoriesResponseSchema: Schema<GetCostCategoriesResponse> =
  s.object<GetCostCategoriesResponse>(
    {
      nextPageToken: s.optional(s.string()),
      costCategoryNames: s.optional(s.array(s.string())),
      costCategoryValues: s.optional(s.array(s.string())),
      returnSize: s.int(),
      totalSize: s.int(),
      _keysMap: {
        nextPageToken: "NextPageToken",
        costCategoryNames: "CostCategoryNames",
        costCategoryValues: "CostCategoryValues",
        returnSize: "ReturnSize",
        totalSize: "TotalSize",
      },
    },
    { additionalProperties: s.json() },
  );
