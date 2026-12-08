import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateBillScenarioUsageModificationErrorSchema,
  type BatchCreateBillScenarioUsageModificationError,
} from "./batch-create-bill-scenario-usage-modification-error.js";
import {
  batchCreateBillScenarioUsageModificationItemSchema,
  type BatchCreateBillScenarioUsageModificationItem,
} from "./batch-create-bill-scenario-usage-modification-item.js";

export type BatchCreateBillScenarioUsageModificationResponse = {
  /** Returns the list of successful usage line items that were created for the Bill Scenario. */
  items?: BatchCreateBillScenarioUsageModificationItem[];
  /**
   * Returns the list of errors reason and the usage item keys that cannot be created in the Bill
   * Scenario.
   */
  errors?: BatchCreateBillScenarioUsageModificationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioUsageModificationResponseSchema: Schema<BatchCreateBillScenarioUsageModificationResponse> =
  s.object<BatchCreateBillScenarioUsageModificationResponse>(
    {
      items: s.optional(s.array(s.lazy(() => batchCreateBillScenarioUsageModificationItemSchema))),
      errors: s.optional(s.array(s.lazy(() => batchCreateBillScenarioUsageModificationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
