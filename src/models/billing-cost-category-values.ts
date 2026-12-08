import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingCostCategoryValues = {
  /** The unique name of the Cost Category. */
  key: string;
  /** The specific value of the Cost Category. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingCostCategoryValuesSchema: Schema<BillingCostCategoryValues> =
  s.object<BillingCostCategoryValues>(
    {
      key: s.string(),
      values: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
