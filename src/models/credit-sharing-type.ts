import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The sharing configuration for the credit. Valid values: DEFAULT, DISABLED, CUSTOM,
 * COST_CATEGORY_RULE.
 */
export const CreditSharingType = {
  Default: "DEFAULT",
  Disabled: "DISABLED",
  Custom: "CUSTOM",
  CostCategoryRule: "COST_CATEGORY_RULE",
} as const;
export type CreditSharingType = (typeof CreditSharingType)[keyof typeof CreditSharingType] | (string & {});

export const creditSharingTypeSchema: EnumSchema<CreditSharingType> =
  s.enumOf<CreditSharingType>(CreditSharingType);
