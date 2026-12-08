import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ColombiaAdditionalInfo = {
  /**
   * The DIAN fiscal responsibility codes from Box 53 of the RUT document (for example, 48 for
   * value-added tax (VAT) responsibility).
   */
  responsibilityCodes?: string[];
  /**
   * The taxpayer category from Box 24 of the RUT document (1 for a legal entity, 2 for a natural
   * person).
   */
  taxpayerTypeCode?: string;
  /** The issue date of the RUT document from Box 61, in YYYY-MM-DD format. */
  issueDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const colombiaAdditionalInfoSchema: Schema<ColombiaAdditionalInfo> = s.object<ColombiaAdditionalInfo>(
  {
    responsibilityCodes: s.optional(s.array(s.string())),
    taxpayerTypeCode: s.optional(s.string()),
    issueDate: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
