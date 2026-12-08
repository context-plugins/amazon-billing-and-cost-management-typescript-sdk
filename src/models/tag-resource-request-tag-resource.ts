import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagResourceRequestTagResource = {
  /** The Amazon Resource Name (ARN) of the resource. */
  resourceArn: string;
  /** One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestTagResourceSchema: Schema<TagResourceRequestTagResource> =
  s.object<TagResourceRequestTagResource>(
    {
      resourceArn: s.string(),
      tags: s.record(s.string(), s.string()),
    },
    { additionalProperties: s.json() },
  );
