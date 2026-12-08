import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";

export type TagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see
   * ResourceTag.
   */
  resourceArn: string;
  /**
   * A list of tag key-value pairs to be added to the resource. Each tag consists of a key and a
   * value, and each key must be unique for the resource. The following restrictions apply to
   * resource tags: Although the maximum number of array members is 200, you can assign a maximum of
   * 50 user-tags to one resource. The remaining are reserved for Amazon Web Services use The
   * maximum length of a key is 128 characters The maximum length of a value is 256 characters Keys
   * and values can only contain alphanumeric characters, spaces, and any of the following: _.:/=+@-
   * Keys and values are case sensitive Keys and
   */
  resourceTags: ResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    resourceTags: s.array(s.lazy(() => resourceTagSchema)),
    _keysMap: {
      resourceArn: "ResourceArn",
      resourceTags: "ResourceTags",
    },
  },
  { additionalProperties: s.json() },
);
