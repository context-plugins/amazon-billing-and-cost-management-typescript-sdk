import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invoiceProfileSchema, type InvoiceProfile } from "./invoice-profile.js";

export type BatchGetInvoiceProfileResponse = {
  /** A list of invoice profiles corresponding to the requested accounts. */
  profiles?: InvoiceProfile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetInvoiceProfileResponseSchema: Schema<BatchGetInvoiceProfileResponse> =
  s.object<BatchGetInvoiceProfileResponse>(
    {
      profiles: s.optional(s.array(s.lazy(() => invoiceProfileSchema))),
      _keysMap: {
        profiles: "Profiles",
      },
    },
    { additionalProperties: s.json() },
  );
