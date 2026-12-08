import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { receiverAddressSchema, type ReceiverAddress } from "./receiver-address.js";

export type InvoiceProfile = {
  /** The account ID the invoice profile is generated for. */
  accountId?: string;
  /** The name of the person receiving the invoice profile. */
  receiverName?: string;
  receiverAddress?: ReceiverAddress;
  /** The email address for the invoice profile receiver. */
  receiverEmail?: string;
  /** This specifies the issuing entity of the invoice. */
  issuer?: string;
  /** Your Tax Registration Number (TRN) information. */
  taxRegistrationNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoiceProfileSchema: Schema<InvoiceProfile> = s.object<InvoiceProfile>(
  {
    accountId: s.optional(s.string()),
    receiverName: s.optional(s.string()),
    receiverAddress: s.optional(s.lazy(() => receiverAddressSchema)),
    receiverEmail: s.optional(s.string()),
    issuer: s.optional(s.string()),
    taxRegistrationNumber: s.optional(s.string()),
    _keysMap: {
      accountId: "AccountId",
      receiverName: "ReceiverName",
      receiverAddress: "ReceiverAddress",
      receiverEmail: "ReceiverEmail",
      issuer: "Issuer",
      taxRegistrationNumber: "TaxRegistrationNumber",
    },
  },
  { additionalProperties: s.json() },
);
