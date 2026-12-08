import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeBatchUpdateBillScenarioUsageModificationErrorSchema,
  type ErrorCodeBatchUpdateBillScenarioUsageModificationError,
} from "./error-code-batch-update-bill-scenario-usage-modification-error.js";

export type BatchUpdateBillScenarioUsageModificationError = {
  /** The ID of the error. */
  id?: string;
  /** The message that describes the error. */
  errorMessage?: string;
  /** The code associated with the error. */
  errorCode?: ErrorCodeBatchUpdateBillScenarioUsageModificationError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateBillScenarioUsageModificationErrorSchema: Schema<BatchUpdateBillScenarioUsageModificationError> =
  s.object<BatchUpdateBillScenarioUsageModificationError>(
    {
      id: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeBatchUpdateBillScenarioUsageModificationErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
