import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateBillScenarioUsageModificationErrorSchema,
  type BatchUpdateBillScenarioUsageModificationError,
} from "./batch-update-bill-scenario-usage-modification-error.js";
import {
  billScenarioUsageModificationItemSchema,
  type BillScenarioUsageModificationItem,
} from "./bill-scenario-usage-modification-item.js";

export type BatchUpdateBillScenarioUsageModificationResponse = {
  /** Returns the list of successful usage line items that were updated for a Bill Scenario. */
  items?: BillScenarioUsageModificationItem[];
  /**
   * Returns the list of error reasons and usage line item IDs that could not be updated for the
   * Bill Scenario.
   */
  errors?: BatchUpdateBillScenarioUsageModificationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateBillScenarioUsageModificationResponseSchema: Schema<BatchUpdateBillScenarioUsageModificationResponse> =
  s.object<BatchUpdateBillScenarioUsageModificationResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billScenarioUsageModificationItemSchema))),
      errors: s.optional(s.array(s.lazy(() => batchUpdateBillScenarioUsageModificationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
