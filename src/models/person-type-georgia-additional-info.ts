import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The legal person or physical person assigned to this TRN in Georgia. */
export const PersonTypeGeorgiaAdditionalInfo = {
  LegalPerson: "Legal Person",
  PhysicalPerson: "Physical Person",
  Business: "Business",
} as const;
export type PersonTypeGeorgiaAdditionalInfo =
  | (typeof PersonTypeGeorgiaAdditionalInfo)[keyof typeof PersonTypeGeorgiaAdditionalInfo]
  | (string & {});

export const personTypeGeorgiaAdditionalInfoSchema: EnumSchema<PersonTypeGeorgiaAdditionalInfo> =
  s.enumOf<PersonTypeGeorgiaAdditionalInfo>(PersonTypeGeorgiaAdditionalInfo);
