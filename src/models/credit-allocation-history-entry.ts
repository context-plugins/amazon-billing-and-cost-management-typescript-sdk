import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { amountSchema, type Amount } from "./amount.js";

export type CreditAllocationHistoryEntry = {
  /** The identifier of the credit that was applied. */
  creditId: string;
  creditAmount: Amount;
  /** A human-readable description of the credit allocation. */
  description?: string;
  /** The Amazon Web Services account the credit was applied to. */
  accountId: string;
  /** The Amazon Web Services service the credit was applied to. */
  appliedServiceName: string;
  /** The billing month of the application in YYYY-MM format. */
  billingMonth: string;
  /** true when the entry was applied to an in-flight bill that has not yet been finalized. */
  isEstimatedBill: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creditAllocationHistoryEntrySchema: Schema<CreditAllocationHistoryEntry> =
  s.object<CreditAllocationHistoryEntry>(
    {
      creditId: s.string(),
      creditAmount: amountSchema,
      description: s.optional(s.string()),
      accountId: s.string(),
      appliedServiceName: s.string(),
      billingMonth: s.string(),
      isEstimatedBill: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
