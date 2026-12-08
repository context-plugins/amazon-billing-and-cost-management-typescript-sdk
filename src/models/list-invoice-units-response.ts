import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoiceUnitSchema, type InvoiceUnit } from "./invoice-unit.js";

export type ListInvoiceUnitsResponse = {
  /**
   * An invoice unit is a set of mutually exclusive accounts that correspond to your business
   * entity.
   */
  invoiceUnits?: InvoiceUnit[];
  /** The next token used to indicate where the returned list should start from. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInvoiceUnitsResponseSchema: Schema<ListInvoiceUnitsResponse> =
  s.object<ListInvoiceUnitsResponse>(
    {
      invoiceUnits: s.optional(s.array(s.lazy(() => invoiceUnitSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        invoiceUnits: "InvoiceUnits",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
