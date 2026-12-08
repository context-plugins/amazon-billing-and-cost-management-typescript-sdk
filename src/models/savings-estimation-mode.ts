import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Retrieves the status of the "savings estimation mode" preference. */
export const SavingsEstimationMode = {
  BeforeDiscounts: "BeforeDiscounts",
  AfterDiscounts: "AfterDiscounts",
} as const;
export type SavingsEstimationMode =
  | (typeof SavingsEstimationMode)[keyof typeof SavingsEstimationMode]
  | (string & {});

export const savingsEstimationModeSchema: EnumSchema<SavingsEstimationMode> =
  s.enumOf<SavingsEstimationMode>(SavingsEstimationMode);
