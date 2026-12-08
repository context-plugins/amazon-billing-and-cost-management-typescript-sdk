import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BusinessSupportDiscount = {
  /**
   * The discount amount applied to the Business Support charge. This value is negative,
   * representing a reduction in the charge.
   */
  discountAmount?: string;
  /**
   * The discount percentage applied to the Business Support charge, expressed as a decimal (for
   * example, 0.12 for a 12% discount).
   */
  discountPercentage?: string;
  /**
   * The type of discount applied. Valid values: Distributor_Discount (a discount applied through a
   * distributor arrangement), SPP_Discount (a discount applied through the Solution Provider
   * Program).
   */
  discountType?: string;
  /** The source or program through which the discount was applied. */
  discountSource?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const businessSupportDiscountSchema: Schema<BusinessSupportDiscount> =
  s.object<BusinessSupportDiscount>(
    {
      discountAmount: s.optional(s.string()),
      discountPercentage: s.optional(s.string()),
      discountType: s.optional(s.string()),
      discountSource: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
