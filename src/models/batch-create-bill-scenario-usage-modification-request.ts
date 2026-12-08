import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateBillScenarioUsageModificationEntrySchema,
  type BatchCreateBillScenarioUsageModificationEntry,
} from "./batch-create-bill-scenario-usage-modification-entry.js";

export type BatchCreateBillScenarioUsageModificationRequest = {
  /** The ID of the Bill Scenario for which you want to create the modeled usage. */
  billScenarioId: string;
  /** List of usage that you want to model in the Bill Scenario. */
  usageModifications: BatchCreateBillScenarioUsageModificationEntry[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioUsageModificationRequestSchema: Schema<BatchCreateBillScenarioUsageModificationRequest> =
  s.object<BatchCreateBillScenarioUsageModificationRequest>(
    {
      billScenarioId: s.string(),
      usageModifications: s.array(s.lazy(() => batchCreateBillScenarioUsageModificationEntrySchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
