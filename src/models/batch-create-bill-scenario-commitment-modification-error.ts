import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";

export type BatchCreateBillScenarioCommitmentModificationError = {
  /** The key of the entry that caused the error. */
  key?: string;
  /** A descriptive message for the error that occurred. */
  errorMessage?: string;
  /** The error code associated with the failed operation. */
  errorCode?: ErrorCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioCommitmentModificationErrorSchema: Schema<BatchCreateBillScenarioCommitmentModificationError> =
  s.object<BatchCreateBillScenarioCommitmentModificationError>(
    {
      key: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeSchema)),
    },
    { additionalProperties: s.json() },
  );
