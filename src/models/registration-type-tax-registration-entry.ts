import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Your tax registration type. This can be either VAT or GST. */
export const RegistrationTypeTaxRegistrationEntry = {
  Vat: "VAT",
  Gst: "GST",
  Cpf: "CPF",
  Cnpj: "CNPJ",
  Sst: "SST",
  Tin: "TIN",
  Nric: "NRIC",
  Pan: "PAN",
  Nip: "NIP",
  Cuit: "CUIT",
  Cdi: "CDI",
  Rut: "RUT",
  Nie: "NIE",
  Ci: "CI",
} as const;
export type RegistrationTypeTaxRegistrationEntry =
  | (typeof RegistrationTypeTaxRegistrationEntry)[keyof typeof RegistrationTypeTaxRegistrationEntry]
  | (string & {});

export const registrationTypeTaxRegistrationEntrySchema: EnumSchema<RegistrationTypeTaxRegistrationEntry> =
  s.enumOf<RegistrationTypeTaxRegistrationEntry>(RegistrationTypeTaxRegistrationEntry);
