import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageAmountSchema, type UsageAmount } from "./usage-amount.js";

export type BatchUpdateBillScenarioUsageModificationEntry = {
  /** The unique identifier of the usage modification to update. */
  id: string;
  /** The updated group identifier for the usage modification. */
  group?: string;
  /** The updated usage amounts for the modification. */
  amounts?: UsageAmount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateBillScenarioUsageModificationEntrySchema: Schema<BatchUpdateBillScenarioUsageModificationEntry> =
  s.object<BatchUpdateBillScenarioUsageModificationEntry>(
    {
      id: s.string(),
      group: s.optional(s.string()),
      amounts: s.optional(s.array(s.lazy(() => usageAmountSchema))),
    },
    { additionalProperties: s.json() },
  );
