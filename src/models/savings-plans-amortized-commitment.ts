import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsPlansAmortizedCommitment = {
  /**
   * The amortized amount of your Savings Plans commitment that was purchased with either a Partial
   * or a NoUpfront.
   */
  amortizedRecurringCommitment?: string;
  /**
   * The amortized amount of your Savings Plans commitment that was purchased with an Upfront or
   * PartialUpfront Savings Plans.
   */
  amortizedUpfrontCommitment?: string;
  /**
   * The total amortized amount of your Savings Plans commitment, regardless of your Savings Plans
   * purchase method.
   */
  totalAmortizedCommitment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansAmortizedCommitmentSchema: Schema<SavingsPlansAmortizedCommitment> =
  s.object<SavingsPlansAmortizedCommitment>(
    {
      amortizedRecurringCommitment: s.optional(s.string()),
      amortizedUpfrontCommitment: s.optional(s.string()),
      totalAmortizedCommitment: s.optional(s.string()),
      _keysMap: {
        amortizedRecurringCommitment: "AmortizedRecurringCommitment",
        amortizedUpfrontCommitment: "AmortizedUpfrontCommitment",
        totalAmortizedCommitment: "TotalAmortizedCommitment",
      },
    },
    { additionalProperties: s.json() },
  );
