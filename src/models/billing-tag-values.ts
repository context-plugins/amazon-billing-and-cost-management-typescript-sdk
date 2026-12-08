import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingTagValues = {
  /** The key for the tag. */
  key: string;
  /** The specific value of the tag. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingTagValuesSchema: Schema<BillingTagValues> = s.object<BillingTagValues>(
  {
    key: s.string(),
    values: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
