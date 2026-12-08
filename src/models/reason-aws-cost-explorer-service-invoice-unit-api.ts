import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** You don't have sufficient access to perform this action. */
export const ReasonAwsCostExplorerServiceInvoiceUnitApi = {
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
export type ReasonAwsCostExplorerServiceInvoiceUnitApi =
  | (typeof ReasonAwsCostExplorerServiceInvoiceUnitApi)[keyof typeof ReasonAwsCostExplorerServiceInvoiceUnitApi]
  | (string & {});

export const reasonAwsCostExplorerServiceInvoiceUnitApiSchema: EnumSchema<ReasonAwsCostExplorerServiceInvoiceUnitApi> =
  s.enumOf<ReasonAwsCostExplorerServiceInvoiceUnitApi>(ReasonAwsCostExplorerServiceInvoiceUnitApi);
