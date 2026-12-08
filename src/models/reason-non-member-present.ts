import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** You don't have sufficient access to perform this action. */
export const ReasonNonMemberPresent = {
  NonMemberPresent: "nonMemberPresent",
  MaxAccountsExceeded: "maxAccountsExceeded",
  MaxInvoiceUnitsExceeded: "maxInvoiceUnitsExceeded",
  DuplicateInvoiceUnit: "duplicateInvoiceUnit",
  MutualExclusionError: "mutualExclusionError",
  AccountMembershipError: "accountMembershipError",
  TaxSettingsError: "taxSettingsError",
  ExpiredNextToken: "expiredNextToken",
  InvalidNextToken: "invalidNextToken",
  InvalidInput: "invalidInput",
  FieldValidationFailed: "fieldValidationFailed",
  CannotParse: "cannotParse",
  UnknownOperation: "unknownOperation",
  Other: "other",
} as const;
export type ReasonNonMemberPresent =
  | (typeof ReasonNonMemberPresent)[keyof typeof ReasonNonMemberPresent]
  | (string & {});

export const reasonNonMemberPresentSchema: EnumSchema<ReasonNonMemberPresent> =
  s.enumOf<ReasonNonMemberPresent>(ReasonNonMemberPresent);
