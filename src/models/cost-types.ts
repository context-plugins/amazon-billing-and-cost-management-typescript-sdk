import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CostTypes = {
  /** Specifies whether a budget includes taxes. The default value is true. */
  includeTax?: boolean;
  /** Specifies whether a budget includes subscriptions. The default value is true. */
  includeSubscription?: boolean;
  /** Specifies whether a budget uses a blended rate. The default value is false. */
  useBlended?: boolean;
  /** Specifies whether a budget includes refunds. The default value is true. */
  includeRefund?: boolean;
  /** Specifies whether a budget includes credits. The default value is true. */
  includeCredit?: boolean;
  /** Specifies whether a budget includes upfront RI costs. The default value is true. */
  includeUpfront?: boolean;
  /**
   * Specifies whether a budget includes recurring fees such as monthly RI fees. The default value
   * is true.
   */
  includeRecurring?: boolean;
  /** Specifies whether a budget includes non-RI subscription costs. The default value is true. */
  includeOtherSubscription?: boolean;
  /** Specifies whether a budget includes support subscription fees. The default value is true. */
  includeSupport?: boolean;
  /** Specifies whether a budget includes discounts. The default value is true. */
  includeDiscount?: boolean;
  /** Specifies whether a budget uses the amortized rate. The default value is false. */
  useAmortized?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const costTypesSchema: Schema<CostTypes> = s.object<CostTypes>(
  {
    includeTax: s.optional(s.boolean()),
    includeSubscription: s.optional(s.boolean()),
    useBlended: s.optional(s.boolean()),
    includeRefund: s.optional(s.boolean()),
    includeCredit: s.optional(s.boolean()),
    includeUpfront: s.optional(s.boolean()),
    includeRecurring: s.optional(s.boolean()),
    includeOtherSubscription: s.optional(s.boolean()),
    includeSupport: s.optional(s.boolean()),
    includeDiscount: s.optional(s.boolean()),
    useAmortized: s.optional(s.boolean()),
    _keysMap: {
      includeTax: "IncludeTax",
      includeSubscription: "IncludeSubscription",
      useBlended: "UseBlended",
      includeRefund: "IncludeRefund",
      includeCredit: "IncludeCredit",
      includeUpfront: "IncludeUpfront",
      includeRecurring: "IncludeRecurring",
      includeOtherSubscription: "IncludeOtherSubscription",
      includeSupport: "IncludeSupport",
      includeDiscount: "IncludeDiscount",
      useAmortized: "UseAmortized",
    },
  },
  { additionalProperties: s.json() },
);
