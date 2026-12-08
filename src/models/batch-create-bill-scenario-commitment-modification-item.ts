import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billScenarioCommitmentModificationActionSchema,
  type BillScenarioCommitmentModificationAction,
} from "./bill-scenario-commitment-modification-action.js";

export type BatchCreateBillScenarioCommitmentModificationItem = {
  /**
   * The key of the successfully created entry. This can be any valid string. This key is useful to
   * identify errors associated with any commitment entry as any error is returned with this key.
   */
  key?: string;
  /** The unique identifier assigned to the created commitment modification. */
  id?: string;
  /** The group identifier for the created commitment modification. */
  group?: string;
  /** The Amazon Web Services account ID associated with the created commitment modification. */
  usageAccountId?: string;
  /** Exactly one member is set. */
  commitmentAction?: BillScenarioCommitmentModificationAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioCommitmentModificationItemSchema: Schema<BatchCreateBillScenarioCommitmentModificationItem> =
  s.object<BatchCreateBillScenarioCommitmentModificationItem>(
    {
      key: s.optional(s.string()),
      id: s.optional(s.string()),
      group: s.optional(s.string()),
      usageAccountId: s.optional(s.string()),
      commitmentAction: s.optional(s.lazy(() => billScenarioCommitmentModificationActionSchema)),
    },
    { additionalProperties: s.json() },
  );
