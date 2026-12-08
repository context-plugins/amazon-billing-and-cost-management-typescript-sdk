import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddSavingsPlanAction = {
  /**
   * The ID of the Savings Plan offering to add. For more information, see
   * DescribeSavingsPlansOfferings.
   */
  savingsPlanOfferingId?: string;
  /**
   * The hourly commitment, in the same currency of the savingsPlanOfferingId. This is a value
   * between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.
   */
  commitment?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addSavingsPlanActionSchema: Schema<AddSavingsPlanAction> = s.object<AddSavingsPlanAction>(
  {
    savingsPlanOfferingId: s.optional(s.string()),
    commitment: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
