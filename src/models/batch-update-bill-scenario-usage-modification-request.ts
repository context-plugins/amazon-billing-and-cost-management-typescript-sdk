import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateBillScenarioUsageModificationEntrySchema,
  type BatchUpdateBillScenarioUsageModificationEntry,
} from "./batch-update-bill-scenario-usage-modification-entry.js";

export type BatchUpdateBillScenarioUsageModificationRequest = {
  /** The ID of the Bill Scenario for which you want to modify the usage lines. */
  billScenarioId: string;
  /** List of usage lines that you want to update in a Bill Scenario identified by the usage ID. */
  usageModifications: BatchUpdateBillScenarioUsageModificationEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateBillScenarioUsageModificationRequestSchema: Schema<BatchUpdateBillScenarioUsageModificationRequest> =
  s.object<BatchUpdateBillScenarioUsageModificationRequest>(
    {
      billScenarioId: s.string(),
      usageModifications: s.array(s.lazy(() => batchUpdateBillScenarioUsageModificationEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
