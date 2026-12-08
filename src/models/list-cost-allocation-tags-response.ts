import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costAllocationTagSchema, type CostAllocationTag } from "./cost-allocation-tag.js";

export type ListCostAllocationTagsResponse = {
  /** A list of cost allocation tags that includes the detailed metadata for each one. */
  costAllocationTags?: CostAllocationTag[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCostAllocationTagsResponseSchema: Schema<ListCostAllocationTagsResponse> =
  s.object<ListCostAllocationTagsResponse>(
    {
      costAllocationTags: s.optional(s.array(s.lazy(() => costAllocationTagSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        costAllocationTags: "CostAllocationTags",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
