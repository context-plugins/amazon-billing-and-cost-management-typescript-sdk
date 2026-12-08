import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sets the "savings estimation mode" preference. */
export const SavingsEstimationModeUpdatePreferencesRequest = {
  BeforeDiscounts: "BeforeDiscounts",
  AfterDiscounts: "AfterDiscounts",
} as const;
export type SavingsEstimationModeUpdatePreferencesRequest =
  | (typeof SavingsEstimationModeUpdatePreferencesRequest)[keyof typeof SavingsEstimationModeUpdatePreferencesRequest]
  | (string & {});

export const savingsEstimationModeUpdatePreferencesRequestSchema: EnumSchema<SavingsEstimationModeUpdatePreferencesRequest> =
  s.enumOf<SavingsEstimationModeUpdatePreferencesRequest>(SavingsEstimationModeUpdatePreferencesRequest);
