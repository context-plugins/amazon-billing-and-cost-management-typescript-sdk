import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The legal person or physical person assigned to this TRN in Kenya. */
export const PersonType = {
  LegalPerson: "Legal Person",
  PhysicalPerson: "Physical Person",
  Business: "Business",
} as const;
export type PersonType = (typeof PersonType)[keyof typeof PersonType] | (string & {});

export const personTypeSchema: EnumSchema<PersonType> = s.enumOf<PersonType>(PersonType);
