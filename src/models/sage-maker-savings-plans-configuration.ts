import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SageMakerSavingsPlansConfiguration = {
  /** The account scope for which you want recommendations. */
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

export const sageMakerSavingsPlansConfigurationSchema: Schema<SageMakerSavingsPlansConfiguration> =
  s.object<SageMakerSavingsPlansConfiguration>(
    {
      accountScope: s.optional(s.string()),
      term: s.optional(s.string()),
      paymentOption: s.optional(s.string()),
      hourlyCommitment: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
