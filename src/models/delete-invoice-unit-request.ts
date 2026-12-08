import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteInvoiceUnitRequest = {
  /** The ARN to identify an invoice unit. This information can't be modified or deleted. */
  invoiceUnitArn: string;
  /** A unique, case-sensitive identifier that you provide to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInvoiceUnitRequestSchema: Schema<DeleteInvoiceUnitRequest> =
  s.object<DeleteInvoiceUnitRequest>(
    {
      invoiceUnitArn: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        invoiceUnitArn: "InvoiceUnitArn",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
