import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the resource. For a list of supported resources, see
   * ResourceTag.
   */
  resourceArn: string;
  /**
   * A list of tag keys associated with tags that need to be removed from the resource. If you
   * specify a tag key that doesn't exist, it's ignored. Although the maximum number of array
   * members is 200, user-tag maximum is 50. The remaining are reserved for Amazon Web Services use.
   */
  resourceTagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceArn: s.string(),
    resourceTagKeys: s.array(s.string()),
    _keysMap: {
      resourceArn: "ResourceArn",
      resourceTagKeys: "ResourceTagKeys",
    },
  },
  { additionalProperties: s.json() },
);
