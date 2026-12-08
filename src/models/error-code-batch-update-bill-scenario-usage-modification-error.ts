import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code associated with the error. */
export const ErrorCodeBatchUpdateBillScenarioUsageModificationError = {
  BadRequest: "BAD_REQUEST",
  NotFound: "NOT_FOUND",
  Conflict: "CONFLICT",
  InternalServerError: "INTERNAL_SERVER_ERROR",
} as const;
export type ErrorCodeBatchUpdateBillScenarioUsageModificationError =
  | (typeof ErrorCodeBatchUpdateBillScenarioUsageModificationError)[keyof typeof ErrorCodeBatchUpdateBillScenarioUsageModificationError]
  | (string & {});

export const errorCodeBatchUpdateBillScenarioUsageModificationErrorSchema: EnumSchema<ErrorCodeBatchUpdateBillScenarioUsageModificationError> =
  s.enumOf<ErrorCodeBatchUpdateBillScenarioUsageModificationError>(
    ErrorCodeBatchUpdateBillScenarioUsageModificationError,
  );
