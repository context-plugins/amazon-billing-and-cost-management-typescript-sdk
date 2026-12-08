import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The registration type in Spain. */
export const RegistrationTypeSpainAdditionalInfo = {
  IntraEu: "Intra-EU",
  Local: "Local",
} as const;
export type RegistrationTypeSpainAdditionalInfo =
  | (typeof RegistrationTypeSpainAdditionalInfo)[keyof typeof RegistrationTypeSpainAdditionalInfo]
  | (string & {});

export const registrationTypeSpainAdditionalInfoSchema: EnumSchema<RegistrationTypeSpainAdditionalInfo> =
  s.enumOf<RegistrationTypeSpainAdditionalInfo>(RegistrationTypeSpainAdditionalInfo);
