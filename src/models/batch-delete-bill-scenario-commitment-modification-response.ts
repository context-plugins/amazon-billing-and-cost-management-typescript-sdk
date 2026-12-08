import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteBillScenarioCommitmentModificationErrorSchema,
  type BatchDeleteBillScenarioCommitmentModificationError,
} from "./batch-delete-bill-scenario-commitment-modification-error.js";

export type BatchDeleteBillScenarioCommitmentModificationResponse = {
  /**
   * Returns the list of errors reason and the commitment item keys that cannot be deleted from the
   * Bill Scenario.
   */
  errors?: BatchDeleteBillScenarioCommitmentModificationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteBillScenarioCommitmentModificationResponseSchema: Schema<BatchDeleteBillScenarioCommitmentModificationResponse> =
  s.object<BatchDeleteBillScenarioCommitmentModificationResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => batchDeleteBillScenarioCommitmentModificationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
