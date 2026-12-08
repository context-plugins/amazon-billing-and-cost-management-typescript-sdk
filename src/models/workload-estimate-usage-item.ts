import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyAwsCostExplorerServiceWorkloadEstimateUsageApiSchema,
  type CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi,
} from "./currency-aws-cost-explorer-service-workload-estimate-usage-api.js";
import { historicalUsageEntitySchema, type HistoricalUsageEntity } from "./historical-usage-entity.js";
import {
  statusWorkloadEstimateUsageItemSchema,
  type StatusWorkloadEstimateUsageItem,
} from "./status-workload-estimate-usage-item.js";
import {
  workloadEstimateUsageQuantitySchema,
  type WorkloadEstimateUsageQuantity,
} from "./workload-estimate-usage-quantity.js";

export type WorkloadEstimateUsageItem = {
  /** The Amazon Web Services service code associated with this usage item. */
  serviceCode: string;
  /** The type of usage for this item. */
  usageType: string;
  /** The specific operation associated with this usage item. */
  operation: string;
  /** The location associated with this usage item. */
  location?: string;
  /** The unique identifier of this usage item. */
  id?: string;
  /** The Amazon Web Services account ID associated with this usage item. */
  usageAccountId?: string;
  /** The group identifier for this usage item. */
  group?: string;
  quantity?: WorkloadEstimateUsageQuantity;
  /** The estimated cost for this usage item. */
  cost?: number;
  /** The currency of the estimated cost. */
  currency?: CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi;
  /** The current status of this usage item. */
  status?: StatusWorkloadEstimateUsageItem;
  historicalUsage?: HistoricalUsageEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workloadEstimateUsageItemSchema: Schema<WorkloadEstimateUsageItem> =
  s.object<WorkloadEstimateUsageItem>(
    {
      serviceCode: s.string(),
      usageType: s.string(),
      operation: s.string(),
      location: s.optional(s.string()),
      id: s.optional(s.string()),
      usageAccountId: s.optional(s.string()),
      group: s.optional(s.string()),
      quantity: s.optional(s.lazy(() => workloadEstimateUsageQuantitySchema)),
      cost: s.optional(s.float64()),
      currency: s.optional(s.lazy(() => currencyAwsCostExplorerServiceWorkloadEstimateUsageApiSchema)),
      status: s.optional(s.lazy(() => statusWorkloadEstimateUsageItemSchema)),
      historicalUsage: s.optional(s.lazy(() => historicalUsageEntitySchema)),
    },
    { additionalProperties: s.json() },
  );
