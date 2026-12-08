import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SouthKoreaAdditionalInfo = {
  /** The business legal name based on the most recently uploaded tax registration certificate. */
  businessRepresentativeName: string;
  /** Line of business based on the most recently uploaded tax registration certificate. */
  lineOfBusiness: string;
  /** Item of business based on the most recently uploaded tax registration certificate. */
  itemOfBusiness: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const southKoreaAdditionalInfoSchema: Schema<SouthKoreaAdditionalInfo> =
  s.object<SouthKoreaAdditionalInfo>(
    {
      businessRepresentativeName: s.string(),
      lineOfBusiness: s.string(),
      itemOfBusiness: s.string(),
    },
    { additionalProperties: s.json() },
  );
