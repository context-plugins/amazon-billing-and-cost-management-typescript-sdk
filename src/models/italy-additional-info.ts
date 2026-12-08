import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerTypeItalyAdditionalInfoSchema,
  type CustomerTypeItalyAdditionalInfo,
} from "./customer-type-italy-additional-info.js";

export type ItalyAdditionalInfo = {
  /**
   * Additional tax information to specify for a TRN in Italy. Use CodiceDestinatario to receive
   * your invoices via web service (API) or FTP.
   */
  sdiAccountId?: string;
  /** The tender procedure identification code. */
  cigNumber?: string;
  /**
   * Additional tax information to specify for a TRN in Italy. This is managed by the
   * Interministerial Committee for Economic Planning (CIPE) which characterizes every public
   * investment project (Individual Project Code).
   */
  cupNumber?: string;
  /**
   * List of service tax codes for your TRN in Italy. You can use your customer tax code as part of
   * a VAT Group.
   */
  taxCode?: string;
  /** The customer type for tax registration in Italy. Valid values are Business or Individual. */
  customerType?: CustomerTypeItalyAdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const italyAdditionalInfoSchema: Schema<ItalyAdditionalInfo> = s.object<ItalyAdditionalInfo>(
  {
    sdiAccountId: s.optional(s.string()),
    cigNumber: s.optional(s.string()),
    cupNumber: s.optional(s.string()),
    taxCode: s.optional(s.string()),
    customerType: s.optional(s.lazy(() => customerTypeItalyAdditionalInfoSchema)),
  },
  { additionalProperties: s.json() },
);
