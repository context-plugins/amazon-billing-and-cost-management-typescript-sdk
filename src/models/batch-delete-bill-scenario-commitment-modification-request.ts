import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteBillScenarioCommitmentModificationRequest = {
  /** The ID of the Bill Scenario for which you want to delete the modeled commitment. */
  billScenarioId: string;
  /** List of commitments that you want to delete from the Bill Scenario. */
  ids: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteBillScenarioCommitmentModificationRequestSchema: Schema<BatchDeleteBillScenarioCommitmentModificationRequest> =
  s.object<BatchDeleteBillScenarioCommitmentModificationRequest>(
    {
      billScenarioId: s.string(),
      ids: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
