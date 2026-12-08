import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costCurrencySchema, type CostCurrency } from "./cost-currency.js";
import { rateTypeVariantExqomeSchema, type RateTypeVariantExqome } from "./rate-type-variant-exqome.js";
import {
  statusAwsCostExplorerServiceWorkloadEstimateApiSchema,
  type StatusAwsCostExplorerServiceWorkloadEstimateApi,
} from "./status-aws-cost-explorer-service-workload-estimate-api.js";

export type CreateWorkloadEstimateResponse = {
  /** The unique identifier for the created workload estimate. */
  id: string;
  /** The name of the created workload estimate. */
  name?: string;
  /** The timestamp when the workload estimate was created. */
  createdAt?: string;
  /** The timestamp when the workload estimate will expire. */
  expiresAt?: string;
  /** The type of pricing rates used for the estimate. */
  rateType?: RateTypeVariantExqome;
  /** The timestamp of the pricing rates used for the estimate. */
  rateTimestamp?: string;
  /** The current status of the workload estimate. */
  status?: StatusAwsCostExplorerServiceWorkloadEstimateApi;
  /** The total estimated cost for the workload. */
  totalCost?: number;
  /** The currency of the estimated cost. */
  costCurrency?: CostCurrency;
  /** An error message if the workload estimate creation failed. */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWorkloadEstimateResponseSchema: Schema<CreateWorkloadEstimateResponse> =
  s.object<CreateWorkloadEstimateResponse>(
    {
      id: s.string(),
      name: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
      rateType: s.optional(s.lazy(() => rateTypeVariantExqomeSchema)),
      rateTimestamp: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsCostExplorerServiceWorkloadEstimateApiSchema)),
      totalCost: s.optional(s.float64()),
      costCurrency: s.optional(s.lazy(() => costCurrencySchema)),
      failureMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
