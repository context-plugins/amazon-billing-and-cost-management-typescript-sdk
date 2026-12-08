import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  billScenarioCommitmentModificationActionSchema,
  type BillScenarioCommitmentModificationAction,
} from "./bill-scenario-commitment-modification-action.js";

export type BillEstimateInputCommitmentModificationSummary = {
  /** The unique identifier of the commitment modification. */
  id?: string;
  /** The group identifier for the commitment modification. */
  group?: string;
  /** The Amazon Web Services account ID associated with this commitment modification. */
  usageAccountId?: string;
  /** Exactly one member is set. */
  commitmentAction?: BillScenarioCommitmentModificationAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billEstimateInputCommitmentModificationSummarySchema: Schema<BillEstimateInputCommitmentModificationSummary> =
  s.object<BillEstimateInputCommitmentModificationSummary>(
    {
      id: s.optional(s.string()),
      group: s.optional(s.string()),
      usageAccountId: s.optional(s.string()),
      commitmentAction: s.optional(s.lazy(() => billScenarioCommitmentModificationActionSchema)),
    },
    { additionalProperties: s.json() },
  );
