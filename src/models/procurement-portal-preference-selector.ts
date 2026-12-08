import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProcurementPortalPreferenceSelector = {
  /**
   * The Amazon Resource Name (ARN) of invoice unit identifiers to which this preference applies.
   */
  invoiceUnitArns?: string[];
  /** The list of seller of record IDs to which this preference applies. */
  sellerOfRecords?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const procurementPortalPreferenceSelectorSchema: Schema<ProcurementPortalPreferenceSelector> =
  s.object<ProcurementPortalPreferenceSelector>(
    {
      invoiceUnitArns: s.optional(s.array(s.string())),
      sellerOfRecords: s.optional(s.array(s.string())),
      _keysMap: {
        invoiceUnitArns: "InvoiceUnitArns",
        sellerOfRecords: "SellerOfRecords",
      },
    },
    { additionalProperties: s.json() },
  );
