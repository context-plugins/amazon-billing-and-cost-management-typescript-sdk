import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the credit participates in billing runs. Valid values: ENABLED, DISABLED. */
export const CreditStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type CreditStatus = (typeof CreditStatus)[keyof typeof CreditStatus] | (string & {});

export const creditStatusSchema: EnumSchema<CreditStatus> = s.enumOf<CreditStatus>(CreditStatus);
