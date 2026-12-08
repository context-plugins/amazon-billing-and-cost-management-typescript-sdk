import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyAwsCostExplorerServiceWorkloadEstimateUsageApiSchema,
  type CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi,
} from "./currency-aws-cost-explorer-service-workload-estimate-usage-api.js";
import { historicalUsageEntitySchema, type HistoricalUsageEntity } from "./historical-usage-entity.js";
import {
  statusAwsCostExplorerServiceWorkloadEstimateUsageApiSchema,
  type StatusAwsCostExplorerServiceWorkloadEstimateUsageApi,
} from "./status-aws-cost-explorer-service-workload-estimate-usage-api.js";
import {
  workloadEstimateUsageQuantitySchema,
  type WorkloadEstimateUsageQuantity,
} from "./workload-estimate-usage-quantity.js";

export type BatchCreateWorkloadEstimateUsageItem = {
  /** The Amazon Web Services service code for this usage estimate. */
  serviceCode: string;
  /** The type of usage that was estimated. */
  usageType: string;
  /** The specific operation associated with this usage estimate. */
  operation: string;
  /** The location associated with this usage estimate. */
  location?: string;
  /** The unique identifier assigned to the created usage estimate. */
  id?: string;
  /** The Amazon Web Services account ID associated with the created usage estimate. */
  usageAccountId?: string;
  /** The group identifier for the created usage estimate. */
  group?: string;
  quantity?: WorkloadEstimateUsageQuantity;
  /** The estimated cost associated with this usage. */
  cost?: number;
  /** The currency of the estimated cost. */
  currency?: CurrencyAwsCostExplorerServiceWorkloadEstimateUsageApi;
  /** The current status of the created usage estimate. */
  status?: StatusAwsCostExplorerServiceWorkloadEstimateUsageApi;
  historicalUsage?: HistoricalUsageEntity;
  /** The key of the successfully created entry. */
  key?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateWorkloadEstimateUsageItemSchema: Schema<BatchCreateWorkloadEstimateUsageItem> =
  s.object<BatchCreateWorkloadEstimateUsageItem>(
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
      status: s.optional(s.lazy(() => statusAwsCostExplorerServiceWorkloadEstimateUsageApiSchema)),
      historicalUsage: s.optional(s.lazy(() => historicalUsageEntitySchema)),
      key: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
