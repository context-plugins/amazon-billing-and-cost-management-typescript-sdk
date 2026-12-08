import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoiceUnitRuleSchema, type InvoiceUnitRule } from "./invoice-unit-rule.js";

export type UpdateInvoiceUnitRequest = {
  /** The ARN to identify an invoice unit. This information can't be modified or deleted. */
  invoiceUnitArn: string;
  /**
   * The assigned description for an invoice unit. This information can't be modified or deleted.
   */
  description?: string;
  /** Whether the invoice unit based tax inheritance is/ should be enabled or disabled. */
  taxInheritanceDisabled?: boolean;
  rule?: InvoiceUnitRule;
  /** A unique, case-sensitive identifier that you provide to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInvoiceUnitRequestSchema: Schema<UpdateInvoiceUnitRequest> =
  s.object<UpdateInvoiceUnitRequest>(
    {
      invoiceUnitArn: s.string(),
      description: s.optional(s.string()),
      taxInheritanceDisabled: s.optional(s.boolean()),
      rule: s.optional(s.lazy(() => invoiceUnitRuleSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        invoiceUnitArn: "InvoiceUnitArn",
        description: "Description",
        taxInheritanceDisabled: "TaxInheritanceDisabled",
        rule: "Rule",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
