import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteBillScenarioUsageModificationErrorSchema,
  type BatchDeleteBillScenarioUsageModificationError,
} from "./batch-delete-bill-scenario-usage-modification-error.js";

export type BatchDeleteBillScenarioUsageModificationResponse = {
  /**
   * Returns the list of errors reason and the usage item keys that cannot be deleted from the Bill
   * Scenario.
   */
  errors?: BatchDeleteBillScenarioUsageModificationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteBillScenarioUsageModificationResponseSchema: Schema<BatchDeleteBillScenarioUsageModificationResponse> =
  s.object<BatchDeleteBillScenarioUsageModificationResponse>(
    {
      errors: s.optional(s.array(s.lazy(() => batchDeleteBillScenarioUsageModificationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
