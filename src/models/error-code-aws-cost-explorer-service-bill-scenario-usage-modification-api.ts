import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code associated with the failed operation. */
export const ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi = {
  BadRequest: "BAD_REQUEST",
  NotFound: "NOT_FOUND",
  Conflict: "CONFLICT",
  InternalServerError: "INTERNAL_SERVER_ERROR",
} as const;
export type ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi =
  | (typeof ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi)[keyof typeof ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi]
  | (string & {});

export const errorCodeAwsCostExplorerServiceBillScenarioUsageModificationApiSchema: EnumSchema<ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi> =
  s.enumOf<ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi>(
    ErrorCodeAwsCostExplorerServiceBillScenarioUsageModificationApi,
  );
