import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GermanyAdditionalInfo = {
  /**
   * The economic identification number (Wirtschafts-Identifikationsnummer, or W-IdNr) in Germany.
   */
  economicIdentificationNumber?: string;
  /** The Steuernummer (tax number issued by the local tax office) in Germany. */
  steuernummer?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const germanyAdditionalInfoSchema: Schema<GermanyAdditionalInfo> = s.object<GermanyAdditionalInfo>(
  {
    economicIdentificationNumber: s.optional(s.string()),
    steuernummer: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
