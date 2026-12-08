import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Shows the status of the "savings estimation mode" preference. */
export const SavingsEstimationModeUpdatePreferencesResponse = {
  BeforeDiscounts: "BeforeDiscounts",
  AfterDiscounts: "AfterDiscounts",
} as const;
export type SavingsEstimationModeUpdatePreferencesResponse =
  | (typeof SavingsEstimationModeUpdatePreferencesResponse)[keyof typeof SavingsEstimationModeUpdatePreferencesResponse]
  | (string & {});

export const savingsEstimationModeUpdatePreferencesResponseSchema: EnumSchema<SavingsEstimationModeUpdatePreferencesResponse> =
  s.enumOf<SavingsEstimationModeUpdatePreferencesResponse>(SavingsEstimationModeUpdatePreferencesResponse);
