import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code associated with the error. */
export const ErrorCodeBatchDeleteBillScenarioCommitmentModificationError = {
  BadRequest: "BAD_REQUEST",
  Conflict: "CONFLICT",
  InternalServerError: "INTERNAL_SERVER_ERROR",
} as const;
export type ErrorCodeBatchDeleteBillScenarioCommitmentModificationError =
  | (typeof ErrorCodeBatchDeleteBillScenarioCommitmentModificationError)[keyof typeof ErrorCodeBatchDeleteBillScenarioCommitmentModificationError]
  | (string & {});

export const errorCodeBatchDeleteBillScenarioCommitmentModificationErrorSchema: EnumSchema<ErrorCodeBatchDeleteBillScenarioCommitmentModificationError> =
  s.enumOf<ErrorCodeBatchDeleteBillScenarioCommitmentModificationError>(
    ErrorCodeBatchDeleteBillScenarioCommitmentModificationError,
  );
