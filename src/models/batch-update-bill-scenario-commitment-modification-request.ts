import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateBillScenarioCommitmentModificationEntrySchema,
  type BatchUpdateBillScenarioCommitmentModificationEntry,
} from "./batch-update-bill-scenario-commitment-modification-entry.js";

export type BatchUpdateBillScenarioCommitmentModificationRequest = {
  /**
   * The ID of the Bill Scenario for which you want to modify the commitment group of a modeled
   * commitment.
   */
  billScenarioId: string;
  /** List of commitments that you want to update in a Bill Scenario. */
  commitmentModifications: BatchUpdateBillScenarioCommitmentModificationEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateBillScenarioCommitmentModificationRequestSchema: Schema<BatchUpdateBillScenarioCommitmentModificationRequest> =
  s.object<BatchUpdateBillScenarioCommitmentModificationRequest>(
    {
      billScenarioId: s.string(),
      commitmentModifications: s.array(
        s.lazy(() => batchUpdateBillScenarioCommitmentModificationEntrySchema),
      ),
    },
    { additionalProperties: s.json() },
  );
