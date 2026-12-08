import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code used for the analysis. */
export const ErrorCodeAwsCostExplorerServiceOperationsApi = {
  NoUsageFound: "NO_USAGE_FOUND",
  InternalFailure: "INTERNAL_FAILURE",
  InvalidSavingsPlansToAdd: "INVALID_SAVINGS_PLANS_TO_ADD",
  InvalidSavingsPlansToExclude: "INVALID_SAVINGS_PLANS_TO_EXCLUDE",
  InvalidAccountId: "INVALID_ACCOUNT_ID",
} as const;
export type ErrorCodeAwsCostExplorerServiceOperationsApi =
  | (typeof ErrorCodeAwsCostExplorerServiceOperationsApi)[keyof typeof ErrorCodeAwsCostExplorerServiceOperationsApi]
  | (string & {});

export const errorCodeAwsCostExplorerServiceOperationsApiSchema: EnumSchema<ErrorCodeAwsCostExplorerServiceOperationsApi> =
  s.enumOf<ErrorCodeAwsCostExplorerServiceOperationsApi>(ErrorCodeAwsCostExplorerServiceOperationsApi);
