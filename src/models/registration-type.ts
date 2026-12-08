import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of your tax registration. This can be either VAT or GST. */
export const RegistrationType = {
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
export type RegistrationType = (typeof RegistrationType)[keyof typeof RegistrationType] | (string & {});

export const registrationTypeSchema: EnumSchema<RegistrationType> =
  s.enumOf<RegistrationType>(RegistrationType);
