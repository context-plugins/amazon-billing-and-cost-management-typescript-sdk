import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsPlansSavings = {
  /**
   * The savings amount that you're accumulating for the usage that's covered by a Savings Plans,
   * when compared to the On-Demand equivalent of the same usage.
   */
  netSavings?: string;
  /** How much the amount that the usage would have cost if it was accrued at the On-Demand rate. */
  onDemandCostEquivalent?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansSavingsSchema: Schema<SavingsPlansSavings> = s.object<SavingsPlansSavings>(
  {
    netSavings: s.optional(s.string()),
    onDemandCostEquivalent: s.optional(s.string()),
    _keysMap: {
      netSavings: "NetSavings",
      onDemandCostEquivalent: "OnDemandCostEquivalent",
    },
  },
  { additionalProperties: s.json() },
);
