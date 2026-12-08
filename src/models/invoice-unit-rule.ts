import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvoiceUnitRule = {
  /** The list of LINKED_ACCOUNT IDs where charges are included within the invoice unit. */
  linkedAccounts?: string[];
  /**
   * A list of Amazon Web Services account IDs that have delegated their billing responsibility to
   * the receiver account through transfer billing. Unlike linked accounts, these bill source
   * accounts can be payer accounts from other organizations that have authorized billing transfer
   * to this account.
   */
  billSourceAccounts?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoiceUnitRuleSchema: Schema<InvoiceUnitRule> = s.object<InvoiceUnitRule>(
  {
    linkedAccounts: s.optional(s.array(s.string())),
    billSourceAccounts: s.optional(s.array(s.string())),
    _keysMap: {
      linkedAccounts: "LinkedAccounts",
      billSourceAccounts: "BillSourceAccounts",
    },
  },
  { additionalProperties: s.json() },
);
