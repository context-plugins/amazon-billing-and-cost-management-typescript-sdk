import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsPlansUtilization = {
  /**
   * The total amount of Savings Plans commitment that's been purchased in an account (or set of
   * accounts).
   */
  totalCommitment?: string;
  /**
   * The amount of your Savings Plans commitment that was consumed from Savings Plans eligible usage
   * in a specific period.
   */
  usedCommitment?: string;
  /**
   * The amount of your Savings Plans commitment that wasn't consumed from Savings Plans eligible
   * usage in a specific period.
   */
  unusedCommitment?: string;
  /** The amount of UsedCommitment divided by the TotalCommitment for your Savings Plans. */
  utilizationPercentage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansUtilizationSchema: Schema<SavingsPlansUtilization> =
  s.object<SavingsPlansUtilization>(
    {
      totalCommitment: s.optional(s.string()),
      usedCommitment: s.optional(s.string()),
      unusedCommitment: s.optional(s.string()),
      utilizationPercentage: s.optional(s.string()),
      _keysMap: {
        totalCommitment: "TotalCommitment",
        usedCommitment: "UsedCommitment",
        unusedCommitment: "UnusedCommitment",
        utilizationPercentage: "UtilizationPercentage",
      },
    },
    { additionalProperties: s.json() },
  );
