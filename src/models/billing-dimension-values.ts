import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingDimensionValues = {
  /**
   * The names of the metadata types that you can use to filter and group your results.
   *
   * @default "LINKED_ACCOUNT"
   */
  key?: "LINKED_ACCOUNT";
  /** The metadata values that you can use to filter and group your results. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingDimensionValuesSchema: Schema<BillingDimensionValues> = s.object<BillingDimensionValues>(
  {
    key: s.defaulted(s.literal("LINKED_ACCOUNT"), "LINKED_ACCOUNT"),
    values: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
