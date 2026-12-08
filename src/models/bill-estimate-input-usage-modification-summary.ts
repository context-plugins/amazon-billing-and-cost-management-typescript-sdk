import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historicalUsageEntitySchema, type HistoricalUsageEntity } from "./historical-usage-entity.js";
import { usageQuantitySchema, type UsageQuantity } from "./usage-quantity.js";

export type BillEstimateInputUsageModificationSummary = {
  /** The Amazon Web Services service code for this usage modification. */
  serviceCode: string;
  /** The type of usage being modified. */
  usageType: string;
  /** The specific operation associated with this usage modification. */
  operation: string;
  /** The location associated with this usage modification. */
  location?: string;
  /** The availability zone associated with this usage modification, if applicable. */
  availabilityZone?: string;
  /** The unique identifier of the usage modification. */
  id?: string;
  /** The group identifier for the usage modification. */
  group?: string;
  /** The Amazon Web Services account ID associated with this usage modification. */
  usageAccountId?: string;
  /** The modified usage quantities. */
  quantities?: UsageQuantity[];
  historicalUsage?: HistoricalUsageEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billEstimateInputUsageModificationSummarySchema: Schema<BillEstimateInputUsageModificationSummary> =
  s.object<BillEstimateInputUsageModificationSummary>(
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
    },
    { additionalProperties: s.json() },
  );
