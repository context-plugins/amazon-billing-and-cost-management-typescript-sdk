import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billScenarioCommitmentModificationActionSchema,
  type BillScenarioCommitmentModificationAction,
} from "./bill-scenario-commitment-modification-action.js";

export type BatchCreateBillScenarioCommitmentModificationEntry = {
  /**
   * A unique identifier for this entry in the batch operation. This can be any valid string. This
   * key is useful to identify errors associated with any commitment entry as any error is returned
   * with this key.
   */
  key: string;
  /** An optional group identifier for the commitment modification. */
  group?: string;
  /** The Amazon Web Services account ID to which this commitment will be applied to. */
  usageAccountId: string;
  /** Exactly one member is set. */
  commitmentAction: BillScenarioCommitmentModificationAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioCommitmentModificationEntrySchema: Schema<BatchCreateBillScenarioCommitmentModificationEntry> =
  s.object<BatchCreateBillScenarioCommitmentModificationEntry>(
    {
      key: s.string(),
      group: s.optional(s.string()),
      usageAccountId: s.string(),
      commitmentAction: billScenarioCommitmentModificationActionSchema,
    },
    { additionalProperties: s.json() },
  );
