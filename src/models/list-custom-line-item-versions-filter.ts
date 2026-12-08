import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listCustomLineItemVersionsBillingPeriodRangeFilterSchema,
  type ListCustomLineItemVersionsBillingPeriodRangeFilter,
} from "./list-custom-line-item-versions-billing-period-range-filter.js";

export type ListCustomLineItemVersionsFilter = {
  billingPeriodRange?: ListCustomLineItemVersionsBillingPeriodRangeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomLineItemVersionsFilterSchema: Schema<ListCustomLineItemVersionsFilter> =
  s.object<ListCustomLineItemVersionsFilter>(
    {
      billingPeriodRange: s.optional(s.lazy(() => listCustomLineItemVersionsBillingPeriodRangeFilterSchema)),
      _keysMap: {
        billingPeriodRange: "BillingPeriodRange",
      },
    },
    { additionalProperties: s.json() },
  );
