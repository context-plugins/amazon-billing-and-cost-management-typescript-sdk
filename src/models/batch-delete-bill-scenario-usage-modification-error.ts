import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeBatchDeleteBillScenarioUsageModificationErrorSchema,
  type ErrorCodeBatchDeleteBillScenarioUsageModificationError,
} from "./error-code-batch-delete-bill-scenario-usage-modification-error.js";

export type BatchDeleteBillScenarioUsageModificationError = {
  /** The ID of the error. */
  id?: string;
  /** The message that describes the error. */
  errorMessage?: string;
  /** The code associated with the error. */
  errorCode?: ErrorCodeBatchDeleteBillScenarioUsageModificationError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteBillScenarioUsageModificationErrorSchema: Schema<BatchDeleteBillScenarioUsageModificationError> =
  s.object<BatchDeleteBillScenarioUsageModificationError>(
    {
      id: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeBatchDeleteBillScenarioUsageModificationErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
