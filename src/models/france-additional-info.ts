import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FranceAdditionalInfo = {
  /** The SIREN number for the company in France. Must be a 9-digit number. */
  sirenNumber: string;
  /** The routing code used for electronic invoicing (e-invoicing) for the company in France. */
  eInvoiceRoutingCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const franceAdditionalInfoSchema: Schema<FranceAdditionalInfo> = s.object<FranceAdditionalInfo>(
  {
    sirenNumber: s.string(),
    eInvoiceRoutingCode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
