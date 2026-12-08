import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingResourceTag = {
  /** The key that's associated with the tag. */
  key: string;
  /** The value that's associated with the tag. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingResourceTagSchema: Schema<BillingResourceTag> = s.object<BillingResourceTag>(
  {
    key: s.string(),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
