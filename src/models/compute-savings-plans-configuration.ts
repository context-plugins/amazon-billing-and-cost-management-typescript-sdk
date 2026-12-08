import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComputeSavingsPlansConfiguration = {
  /**
   * The account scope for which you want recommendations. Amazon Web Services calculates
   * recommendations including the management account and member accounts if the value is set to
   * PAYER. If the value is LINKED, recommendations are calculated for individual member accounts
   * only.
   */
  accountScope?: string;
  /** The Savings Plans recommendation term in years. */
  term?: string;
  /** The payment option for the commitment. */
  paymentOption?: string;
  /** The hourly commitment for the Savings Plans type. */
  hourlyCommitment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeSavingsPlansConfigurationSchema: Schema<ComputeSavingsPlansConfiguration> =
  s.object<ComputeSavingsPlansConfiguration>(
    {
      accountScope: s.optional(s.string()),
      term: s.optional(s.string()),
      paymentOption: s.optional(s.string()),
      hourlyCommitment: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
