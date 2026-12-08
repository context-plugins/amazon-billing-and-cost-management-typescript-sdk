import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTagsResponse = {
  /**
   * The token for the next set of retrievable results. Amazon Web Services provides the token when
   * the response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** The tags that match your request. */
  tags: string[];
  /** The number of query results that Amazon Web Services returns at a time. */
  returnSize: number;
  /** The total number of query results. */
  totalSize: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTagsResponseSchema: Schema<GetTagsResponse> = s.object<GetTagsResponse>(
  {
    nextPageToken: s.optional(s.string()),
    tags: s.array(s.string()),
    returnSize: s.int(),
    totalSize: s.int(),
    _keysMap: {
      nextPageToken: "NextPageToken",
      tags: "Tags",
      returnSize: "ReturnSize",
      totalSize: "TotalSize",
    },
  },
  { additionalProperties: s.json() },
);
