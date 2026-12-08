import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Filters = {
  /**
   * An optional input to the list API. You can specify a list of invoice unit names inside filters
   * to return invoice units that match only the specified invoice unit names. If multiple names are
   * provided, the result is an OR condition (match any) of the specified invoice unit names.
   */
  names?: string[];
  /**
   * You can specify a list of Amazon Web Services account IDs inside filters to return invoice
   * units that match only the specified accounts. If multiple accounts are provided, the result is
   * an OR condition (match any) of the specified accounts. This filter only matches the specified
   * accounts on the invoice receivers of the invoice units.
   */
  invoiceReceivers?: string[];
  /**
   * You can specify a list of Amazon Web Services account IDs inside filters to return invoice
   * units that match only the specified accounts. If multiple accounts are provided, the result is
   * an OR condition (match any) of the specified accounts. The specified account IDs are matched
   * with either the receiver or the linked accounts in the rules.
   */
  accounts?: string[];
  /**
   * A list of Amazon Web Services account IDs used to filter invoice units. These are payer
   * accounts from other Organizations that have delegated their billing responsibility to the
   * receiver account through the billing transfer feature.
   */
  billSourceAccounts?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filtersSchema: Schema<Filters> = s.object<Filters>(
  {
    names: s.optional(s.array(s.string())),
    invoiceReceivers: s.optional(s.array(s.string())),
    accounts: s.optional(s.array(s.string())),
    billSourceAccounts: s.optional(s.array(s.string())),
    _keysMap: {
      names: "Names",
      invoiceReceivers: "InvoiceReceivers",
      accounts: "Accounts",
      billSourceAccounts: "BillSourceAccounts",
    },
  },
  { additionalProperties: s.json() },
);
