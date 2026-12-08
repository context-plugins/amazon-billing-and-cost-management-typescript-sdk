import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingconductorListTagsForResourceResponse = {
  /** The tags for the resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingconductorListTagsForResourceResponseSchema: Schema<BillingconductorListTagsForResourceResponse> =
  s.object<BillingconductorListTagsForResourceResponse>(
    {
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
