import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoiceUnitRuleSchema, type InvoiceUnitRule } from "./invoice-unit-rule.js";
import { invoicingResourceTagSchema, type InvoicingResourceTag } from "./invoicing-resource-tag.js";

export type CreateInvoiceUnitRequest = {
  /**
   * The unique name of the invoice unit that is shown on the generated invoice. This can't be
   * changed once it is set. To change this name, you must delete the invoice unit recreate.
   */
  name: string;
  /**
   * The Amazon Web Services account ID chosen to be the receiver of an invoice unit. All invoices
   * generated for that invoice unit will be sent to this account ID.
   */
  invoiceReceiver: string;
  /** The invoice unit's description. This can be changed at a later time. */
  description?: string;
  /** Whether the invoice unit based tax inheritance is/ should be enabled or disabled. */
  taxInheritanceDisabled?: boolean;
  rule: InvoiceUnitRule;
  /** The tag structure that contains a tag key and value. */
  resourceTags?: InvoicingResourceTag[];
  /** A unique, case-sensitive identifier that you provide to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInvoiceUnitRequestSchema: Schema<CreateInvoiceUnitRequest> =
  s.object<CreateInvoiceUnitRequest>(
    {
      name: s.string(),
      invoiceReceiver: s.string(),
      description: s.optional(s.string()),
      taxInheritanceDisabled: s.optional(s.boolean()),
      rule: invoiceUnitRuleSchema,
      resourceTags: s.optional(s.array(s.lazy(() => invoicingResourceTagSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        invoiceReceiver: "InvoiceReceiver",
        description: "Description",
        taxInheritanceDisabled: "TaxInheritanceDisabled",
        rule: "Rule",
        resourceTags: "ResourceTags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
