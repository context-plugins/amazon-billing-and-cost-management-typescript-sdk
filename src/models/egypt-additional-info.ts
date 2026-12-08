import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EgyptAdditionalInfo = {
  /** The unique identification number provided by the Egypt Tax Authority. */
  uniqueIdentificationNumber?: string;
  /**
   * The expiration date of the unique identification number provided by the Egypt Tax Authority.
   */
  uniqueIdentificationNumberExpirationDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const egyptAdditionalInfoSchema: Schema<EgyptAdditionalInfo> = s.object<EgyptAdditionalInfo>(
  {
    uniqueIdentificationNumber: s.optional(s.string()),
    uniqueIdentificationNumberExpirationDate: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
