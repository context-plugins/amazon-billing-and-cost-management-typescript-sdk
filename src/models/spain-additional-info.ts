import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registrationTypeSpainAdditionalInfoSchema,
  type RegistrationTypeSpainAdditionalInfo,
} from "./registration-type-spain-additional-info.js";

export type SpainAdditionalInfo = {
  /** The registration type in Spain. */
  registrationType: RegistrationTypeSpainAdditionalInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spainAdditionalInfoSchema: Schema<SpainAdditionalInfo> = s.object<SpainAdditionalInfo>(
  {
    registrationType: registrationTypeSpainAdditionalInfoSchema,
  },
  { additionalProperties: s.json() },
);
