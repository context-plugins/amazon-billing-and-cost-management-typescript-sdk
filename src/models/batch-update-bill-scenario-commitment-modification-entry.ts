import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchUpdateBillScenarioCommitmentModificationEntry = {
  /** The unique identifier of the commitment modification to update. */
  id: string;
  /** The updated group identifier for the commitment modification. */
  group?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateBillScenarioCommitmentModificationEntrySchema: Schema<BatchUpdateBillScenarioCommitmentModificationEntry> =
  s.object<BatchUpdateBillScenarioCommitmentModificationEntry>(
    {
      id: s.string(),
      group: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
