import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { valueSchema, type Value } from "./value.js";

export type BillingPreferenceForKey = {
  /** The preference key. Format depends on the feature being updated. */
  key: string;
  /** The preference value. Valid values: ENABLED or DISABLED. */
  value: Value;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingPreferenceForKeySchema: Schema<BillingPreferenceForKey> =
  s.object<BillingPreferenceForKey>(
    {
      key: s.string(),
      value: valueSchema,
    },
    { additionalProperties: s.json() },
  );
