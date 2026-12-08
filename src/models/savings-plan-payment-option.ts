import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SavingsPlanPaymentOption = {
  AllUpfront: "All Upfront",
  PartialUpfront: "Partial Upfront",
  NoUpfront: "No Upfront",
} as const;
export type SavingsPlanPaymentOption =
  | (typeof SavingsPlanPaymentOption)[keyof typeof SavingsPlanPaymentOption]
  | (string & {});

export const savingsPlanPaymentOptionSchema: EnumSchema<SavingsPlanPaymentOption> =
  s.enumOf<SavingsPlanPaymentOption>(SavingsPlanPaymentOption);
