import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetInvoiceUnitRequest = {
  /** The ARN to identify an invoice unit. This information can't be modified or deleted. */
  invoiceUnitArn: string;
  /**
   * The state of an invoice unit at a specified time. You can see legacy invoice units that are
   * currently deleted if the AsOf time is set to before it was deleted. If an AsOf is not provided,
   * the default value is the current time.
   */
  asOf?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInvoiceUnitRequestSchema: Schema<GetInvoiceUnitRequest> = s.object<GetInvoiceUnitRequest>(
  {
    invoiceUnitArn: s.string(),
    asOf: s.optional(s.dateTime()),
    _keysMap: {
      invoiceUnitArn: "InvoiceUnitArn",
      asOf: "AsOf",
    },
  },
  { additionalProperties: s.json() },
);
