import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateBillScenarioCommitmentModificationErrorSchema,
  type BatchCreateBillScenarioCommitmentModificationError,
} from "./batch-create-bill-scenario-commitment-modification-error.js";
import {
  batchCreateBillScenarioCommitmentModificationItemSchema,
  type BatchCreateBillScenarioCommitmentModificationItem,
} from "./batch-create-bill-scenario-commitment-modification-item.js";

export type BatchCreateBillScenarioCommitmentModificationResponse = {
  /**
   * Returns the list of successful commitment line items that were created for the Bill Scenario.
   */
  items?: BatchCreateBillScenarioCommitmentModificationItem[];
  /**
   * Returns the list of errors reason and the commitment item keys that cannot be created in the
   * Bill Scenario.
   */
  errors?: BatchCreateBillScenarioCommitmentModificationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioCommitmentModificationResponseSchema: Schema<BatchCreateBillScenarioCommitmentModificationResponse> =
  s.object<BatchCreateBillScenarioCommitmentModificationResponse>(
    {
      items: s.optional(s.array(s.lazy(() => batchCreateBillScenarioCommitmentModificationItemSchema))),
      errors: s.optional(s.array(s.lazy(() => batchCreateBillScenarioCommitmentModificationErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
