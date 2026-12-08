import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateBillScenarioCommitmentModificationErrorSchema,
  type BatchUpdateBillScenarioCommitmentModificationError,
} from "./batch-update-bill-scenario-commitment-modification-error.js";
import {
  billScenarioCommitmentModificationItemSchema,
  type BillScenarioCommitmentModificationItem,
} from "./bill-scenario-commitment-modification-item.js";

export type BatchUpdateBillScenarioCommitmentModificationResponse = {
  /** Returns the list of successful commitment line items that were updated for a Bill Scenario. */
  items?: BillScenarioCommitmentModificationItem[];
  /**
   * Returns the list of error reasons and commitment line item IDs that could not be updated for
   * the Bill Scenario.
   */
  errors?: BatchUpdateBillScenarioCommitmentModificationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateBillScenarioCommitmentModificationResponseSchema: Schema<BatchUpdateBillScenarioCommitmentModificationResponse> =
  s.object<BatchUpdateBillScenarioCommitmentModificationResponse>(
    {
      items: s.optional(s.array(s.lazy(() => billScenarioCommitmentModificationItemSchema))),
      errors: s.optional(s.array(s.lazy(() => batchUpdateBillScenarioCommitmentModificationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
