import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2InstanceSavingsPlansConfiguration = {
  /** The account scope for which you want recommendations. */
  accountScope?: string;
  /** The Savings Plans recommendation term in years. */
  term?: string;
  /** The payment option for the commitment. */
  paymentOption?: string;
  /** The hourly commitment for the Savings Plans type. */
  hourlyCommitment?: string;
  /** The instance family of the recommended Savings Plans. */
  instanceFamily?: string;
  /** The Amazon Web Services Region of the commitment. */
  savingsPlansRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceSavingsPlansConfigurationSchema: Schema<Ec2InstanceSavingsPlansConfiguration> =
  s.object<Ec2InstanceSavingsPlansConfiguration>(
    {
      accountScope: s.optional(s.string()),
      term: s.optional(s.string()),
      paymentOption: s.optional(s.string()),
      hourlyCommitment: s.optional(s.string()),
      instanceFamily: s.optional(s.string()),
      savingsPlansRegion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
