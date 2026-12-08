import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historicalUsageEntitySchema, type HistoricalUsageEntity } from "./historical-usage-entity.js";
import { usageQuantitySchema, type UsageQuantity } from "./usage-quantity.js";

export type BatchCreateBillScenarioUsageModificationItem = {
  /** The Amazon Web Services service code for this usage modification. */
  serviceCode: string;
  /** The type of usage that was modified. */
  usageType: string;
  /** The specific operation associated with this usage modification. */
  operation: string;
  /** The location associated with this usage modification. */
  location?: string;
  /** The availability zone associated with this usage modification, if applicable. */
  availabilityZone?: string;
  /** The unique identifier assigned to the created usage modification. */
  id?: string;
  /** The group identifier for the created usage modification. */
  group?: string;
  /** The Amazon Web Services account ID associated with the created usage modification. */
  usageAccountId?: string;
  /** The modified usage quantities. */
  quantities?: UsageQuantity[];
  historicalUsage?: HistoricalUsageEntity;
  /** The key of the successfully created entry. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateBillScenarioUsageModificationItemSchema: Schema<BatchCreateBillScenarioUsageModificationItem> =
  s.object<BatchCreateBillScenarioUsageModificationItem>(
    {
      serviceCode: s.string(),
      usageType: s.string(),
      operation: s.string(),
      location: s.optional(s.string()),
      availabilityZone: s.optional(s.string()),
      id: s.optional(s.string()),
      group: s.optional(s.string()),
      usageAccountId: s.optional(s.string()),
      quantities: s.optional(s.array(s.lazy(() => usageQuantitySchema))),
      historicalUsage: s.optional(s.lazy(() => historicalUsageEntitySchema)),
      key: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
