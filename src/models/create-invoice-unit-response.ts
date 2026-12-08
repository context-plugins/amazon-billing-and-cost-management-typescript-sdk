import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateInvoiceUnitResponse = {
  /** The ARN to identify an invoice unit. This information can't be modified or deleted. */
  invoiceUnitArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInvoiceUnitResponseSchema: Schema<CreateInvoiceUnitResponse> =
  s.object<CreateInvoiceUnitResponse>(
    {
      invoiceUnitArn: s.optional(s.string()),
      _keysMap: {
        invoiceUnitArn: "InvoiceUnitArn",
      },
    },
    { additionalProperties: s.json() },
  );
