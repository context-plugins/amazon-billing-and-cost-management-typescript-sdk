import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MexicoAdditionalInfo = {
  /**
   * The SAT-assigned tax regime code for your business in Mexico. Must be a 3-digit number (for
   * example, 601 for General de Ley Personas Morales).
   */
  taxRegime?: string;
  /** The full name of the SAT tax regime associated with your business in Mexico. */
  taxRegimeFullName?: string;
  /**
   * The SAT CFDI usage code that identifies the purpose of the invoice in Mexico (for example, G01
   * for goods acquisition, S01 for no tax effects).
   */
  cfdiUsageCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mexicoAdditionalInfoSchema: Schema<MexicoAdditionalInfo> = s.object<MexicoAdditionalInfo>(
  {
    taxRegime: s.optional(s.string()),
    taxRegimeFullName: s.optional(s.string()),
    cfdiUsageCode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
