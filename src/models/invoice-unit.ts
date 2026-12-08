import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoiceUnitRuleSchema, type InvoiceUnitRule } from "./invoice-unit-rule.js";

export type InvoiceUnit = {
  /** ARN to identify an invoice unit. This information can't be modified or deleted. */
  invoiceUnitArn?: string;
  /** The account that receives invoices related to the invoice unit. */
  invoiceReceiver?: string;
  /** A unique name that is distinctive within your Amazon Web Services. */
  name?: string;
  /**
   * The assigned description for an invoice unit. This information can't be modified or deleted.
   */
  description?: string;
  /** Whether the invoice unit based tax inheritance is/ should be enabled or disabled. */
  taxInheritanceDisabled?: boolean;
  rule?: InvoiceUnitRule;
  /**
   * The last time the invoice unit was updated. This is important to determine the version of
   * invoice unit configuration used to create the invoices. Any invoice created after this modified
   * time will use this invoice unit configuration.
   */
  lastModified?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoiceUnitSchema: Schema<InvoiceUnit> = s.object<InvoiceUnit>(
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
