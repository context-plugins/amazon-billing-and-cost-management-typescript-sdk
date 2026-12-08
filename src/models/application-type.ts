import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When the credit is applied during bill computation. Valid values: BEFORE_CROSS_SERVICE_DISCOUNTS,
 * AFTER_DISCOUNTS.
 */
export const ApplicationType = {
  BeforeCrossServiceDiscounts: "BEFORE_CROSS_SERVICE_DISCOUNTS",
  AfterDiscounts: "AFTER_DISCOUNTS",
} as const;
export type ApplicationType = (typeof ApplicationType)[keyof typeof ApplicationType] | (string & {});

export const applicationTypeSchema: EnumSchema<ApplicationType> = s.enumOf<ApplicationType>(ApplicationType);
