import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeBatchUpdateBillScenarioCommitmentModificationErrorSchema,
  type ErrorCodeBatchUpdateBillScenarioCommitmentModificationError,
} from "./error-code-batch-update-bill-scenario-commitment-modification-error.js";

export type BatchUpdateBillScenarioCommitmentModificationError = {
  /** The ID of the error. */
  id?: string;
  /** The code associated with the error. */
  errorCode?: ErrorCodeBatchUpdateBillScenarioCommitmentModificationError;
  /** The message that describes the error. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateBillScenarioCommitmentModificationErrorSchema: Schema<BatchUpdateBillScenarioCommitmentModificationError> =
  s.object<BatchUpdateBillScenarioCommitmentModificationError>(
    {
      id: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeBatchUpdateBillScenarioCommitmentModificationErrorSchema)),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
