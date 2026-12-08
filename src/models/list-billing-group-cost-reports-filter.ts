import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListBillingGroupCostReportsFilter = {
  /** The list of Amazon Resource Names (ARNs) used to filter billing groups to retrieve reports. */
  billingGroupArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillingGroupCostReportsFilterSchema: Schema<ListBillingGroupCostReportsFilter> =
  s.object<ListBillingGroupCostReportsFilter>(
    {
      billingGroupArns: s.optional(s.array(s.string())),
      _keysMap: {
        billingGroupArns: "BillingGroupArns",
      },
    },
    { additionalProperties: s.json() },
  );
