import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrazilAdditionalInfo = {
  /**
   * The Cadastro de Contribuintes Mobiliários (CCM) code for your TRN in Brazil. This only applies
   * for a CNPJ tax type for the São Paulo municipality.
   */
  ccmCode?: string;
  /**
   * Legal nature of business, based on your TRN in Brazil. This only applies for a CNPJ tax type.
   */
  legalNatureCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brazilAdditionalInfoSchema: Schema<BrazilAdditionalInfo> = s.object<BrazilAdditionalInfo>(
  {
    ccmCode: s.optional(s.string()),
    legalNatureCode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
