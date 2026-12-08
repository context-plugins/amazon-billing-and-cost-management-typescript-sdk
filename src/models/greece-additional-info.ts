import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GreeceAdditionalInfo = {
  /** The code of contracting authority for e-invoicing. */
  contractingAuthorityCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greeceAdditionalInfoSchema: Schema<GreeceAdditionalInfo> = s.object<GreeceAdditionalInfo>(
  {
    contractingAuthorityCode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
