import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoiceUnitRuleSchema, type InvoiceUnitRule } from "./invoice-unit-rule.js";

export type GetInvoiceUnitResponse = {
  /** The ARN to identify an invoice unit. This information can't be modified or deleted. */
  invoiceUnitArn?: string;
  /**
   * The Amazon Web Services account ID chosen to be the receiver of an invoice unit. All invoices
   * generated for that invoice unit will be sent to this account ID.
   */
  invoiceReceiver?: string;
  /** The unique name of the invoice unit that is shown on the generated invoice. */
  name?: string;
  /** The assigned description for an invoice unit. */
  description?: string;
  /** Whether the invoice unit based tax inheritance is/ should be enabled or disabled. */
  taxInheritanceDisabled?: boolean;
  rule?: InvoiceUnitRule;
  /** The most recent date the invoice unit response was updated. */
  lastModified?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInvoiceUnitResponseSchema: Schema<GetInvoiceUnitResponse> = s.object<GetInvoiceUnitResponse>(
  {
    invoiceUnitArn: s.optional(s.string()),
    invoiceReceiver: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    taxInheritanceDisabled: s.optional(s.boolean()),
    rule: s.optional(s.lazy(() => invoiceUnitRuleSchema)),
    lastModified: s.optional(s.dateTime()),
    _keysMap: {
      invoiceUnitArn: "InvoiceUnitArn",
      invoiceReceiver: "InvoiceReceiver",
      name: "Name",
      description: "Description",
      taxInheritanceDisabled: "TaxInheritanceDisabled",
      rule: "Rule",
      lastModified: "LastModified",
    },
  },
  { additionalProperties: s.json() },
);
