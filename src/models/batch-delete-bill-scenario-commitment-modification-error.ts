import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeBatchDeleteBillScenarioCommitmentModificationErrorSchema,
  type ErrorCodeBatchDeleteBillScenarioCommitmentModificationError,
} from "./error-code-batch-delete-bill-scenario-commitment-modification-error.js";

export type BatchDeleteBillScenarioCommitmentModificationError = {
  /** The ID of the error. */
  id?: string;
  /** The code associated with the error. */
  errorCode?: ErrorCodeBatchDeleteBillScenarioCommitmentModificationError;
  /** The message that describes the error. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteBillScenarioCommitmentModificationErrorSchema: Schema<BatchDeleteBillScenarioCommitmentModificationError> =
  s.object<BatchDeleteBillScenarioCommitmentModificationError>(
    {
      id: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeBatchDeleteBillScenarioCommitmentModificationErrorSchema)),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
