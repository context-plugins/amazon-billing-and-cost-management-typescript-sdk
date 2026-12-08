import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of your tax registration. */
export const RegistrationTypeTaxRegistration = {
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
export type RegistrationTypeTaxRegistration =
  | (typeof RegistrationTypeTaxRegistration)[keyof typeof RegistrationTypeTaxRegistration]
  | (string & {});

export const registrationTypeTaxRegistrationSchema: EnumSchema<RegistrationTypeTaxRegistration> =
  s.enumOf<RegistrationTypeTaxRegistration>(RegistrationTypeTaxRegistration);
