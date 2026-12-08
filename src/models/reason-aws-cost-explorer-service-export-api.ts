import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the validation exception. */
export const ReasonAwsCostExplorerServiceExportApi = {
  UnknownOperation: "unknownOperation",
  CannotParse: "cannotParse",
  FieldValidationFailed: "fieldValidationFailed",
  Other: "other",
} as const;
export type ReasonAwsCostExplorerServiceExportApi =
  | (typeof ReasonAwsCostExplorerServiceExportApi)[keyof typeof ReasonAwsCostExplorerServiceExportApi]
  | (string & {});

export const reasonAwsCostExplorerServiceExportApiSchema: EnumSchema<ReasonAwsCostExplorerServiceExportApi> =
  s.enumOf<ReasonAwsCostExplorerServiceExportApi>(ReasonAwsCostExplorerServiceExportApi);
