import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The code associated with the error. */
export const ErrorCodeBatchUpdateBillScenarioCommitmentModificationError = {
  BadRequest: "BAD_REQUEST",
  NotFound: "NOT_FOUND",
  Conflict: "CONFLICT",
  InternalServerError: "INTERNAL_SERVER_ERROR",
} as const;
export type ErrorCodeBatchUpdateBillScenarioCommitmentModificationError =
  | (typeof ErrorCodeBatchUpdateBillScenarioCommitmentModificationError)[keyof typeof ErrorCodeBatchUpdateBillScenarioCommitmentModificationError]
  | (string & {});

export const errorCodeBatchUpdateBillScenarioCommitmentModificationErrorSchema: EnumSchema<ErrorCodeBatchUpdateBillScenarioCommitmentModificationError> =
  s.enumOf<ErrorCodeBatchUpdateBillScenarioCommitmentModificationError>(
    ErrorCodeBatchUpdateBillScenarioCommitmentModificationError,
  );
