import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";

export type ListTagsForResourceResponse = {
  /** A list of tag key value pairs that are associated with the resource. */
  resourceTags?: ResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceResponseSchema: Schema<ListTagsForResourceResponse> =
  s.object<ListTagsForResourceResponse>(
    {
      resourceTags: s.optional(s.array(s.lazy(() => resourceTagSchema))),
      _keysMap: {
        resourceTags: "ResourceTags",
      },
    },
    { additionalProperties: s.json() },
  );
