import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code associated with the error. */
export const ErrorCodeBatchDeleteBillScenarioUsageModificationError = {
  BadRequest: "BAD_REQUEST",
  Conflict: "CONFLICT",
  InternalServerError: "INTERNAL_SERVER_ERROR",
} as const;
export type ErrorCodeBatchDeleteBillScenarioUsageModificationError =
  | (typeof ErrorCodeBatchDeleteBillScenarioUsageModificationError)[keyof typeof ErrorCodeBatchDeleteBillScenarioUsageModificationError]
  | (string & {});

export const errorCodeBatchDeleteBillScenarioUsageModificationErrorSchema: EnumSchema<ErrorCodeBatchDeleteBillScenarioUsageModificationError> =
  s.enumOf<ErrorCodeBatchDeleteBillScenarioUsageModificationError>(
    ErrorCodeBatchDeleteBillScenarioUsageModificationError,
  );
