import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  costCurrencyUpdateWorkloadEstimateResponseSchema,
  type CostCurrencyUpdateWorkloadEstimateResponse,
} from "./cost-currency-update-workload-estimate-response.js";
import {
  rateTypeUpdateWorkloadEstimateResponseSchema,
  type RateTypeUpdateWorkloadEstimateResponse,
} from "./rate-type-update-workload-estimate-response.js";
import {
  statusUpdateWorkloadEstimateResponseSchema,
  type StatusUpdateWorkloadEstimateResponse,
} from "./status-update-workload-estimate-response.js";

export type UpdateWorkloadEstimateResponse = {
  /** The unique identifier of the updated workload estimate. */
  id: string;
  /** The updated name of the workload estimate. */
  name?: string;
  /** The timestamp when the workload estimate was originally created. */
  createdAt?: string;
  /** The updated expiration timestamp for the workload estimate. */
  expiresAt?: string;
  /** The type of pricing rates used for the updated estimate. */
  rateType?: RateTypeUpdateWorkloadEstimateResponse;
  /** The timestamp of the pricing rates used for the updated estimate. */
  rateTimestamp?: string;
  /** The current status of the updated workload estimate. */
  status?: StatusUpdateWorkloadEstimateResponse;
  /** The updated total estimated cost for the workload. */
  totalCost?: number;
  /** The currency of the updated estimated cost. */
  costCurrency?: CostCurrencyUpdateWorkloadEstimateResponse;
  /** An error message if the workload estimate update failed. */
  failureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkloadEstimateResponseSchema: Schema<UpdateWorkloadEstimateResponse> =
  s.object<UpdateWorkloadEstimateResponse>(
    {
      id: s.string(),
      name: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
      rateType: s.optional(s.lazy(() => rateTypeUpdateWorkloadEstimateResponseSchema)),
      rateTimestamp: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusUpdateWorkloadEstimateResponseSchema)),
      totalCost: s.optional(s.float64()),
      costCurrency: s.optional(s.lazy(() => costCurrencyUpdateWorkloadEstimateResponseSchema)),
      failureMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
