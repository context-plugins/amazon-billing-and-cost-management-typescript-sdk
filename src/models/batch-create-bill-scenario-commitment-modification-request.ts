import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateBillScenarioCommitmentModificationEntrySchema,
  type BatchCreateBillScenarioCommitmentModificationEntry,
} from "./batch-create-bill-scenario-commitment-modification-entry.js";

export type BatchCreateBillScenarioCommitmentModificationRequest = {
  /** The ID of the Bill Scenario for which you want to create the modeled commitment. */
  billScenarioId: string;
  /** List of commitments that you want to model in the Bill Scenario. */
  commitmentModifications: BatchCreateBillScenarioCommitmentModificationEntry[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioCommitmentModificationRequestSchema: Schema<BatchCreateBillScenarioCommitmentModificationRequest> =
  s.object<BatchCreateBillScenarioCommitmentModificationRequest>(
    {
      billScenarioId: s.string(),
      commitmentModifications: s.array(
        s.lazy(() => batchCreateBillScenarioCommitmentModificationEntrySchema),
      ),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
