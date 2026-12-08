import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billIntervalSchema, type BillInterval } from "./bill-interval.js";
import {
  statusAwsCostExplorerServiceBillEstimateApiSchema,
  type StatusAwsCostExplorerServiceBillEstimateApi,
} from "./status-aws-cost-explorer-service-bill-estimate-api.js";

export type BillEstimateSummary = {
  /** The unique identifier of the bill estimate. */
  id: string;
  /** The name of the bill estimate. */
  name?: string;
  /** The current status of the bill estimate. */
  status?: StatusAwsCostExplorerServiceBillEstimateApi;
  billInterval?: BillInterval;
  /** The timestamp when the bill estimate was created. */
  createdAt?: string;
  /** The timestamp when the bill estimate will expire. */
  expiresAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billEstimateSummarySchema: Schema<BillEstimateSummary> = s.object<BillEstimateSummary>(
  {
    id: s.string(),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsCostExplorerServiceBillEstimateApiSchema)),
    billInterval: s.optional(s.lazy(() => billIntervalSchema)),
    createdAt: s.optional(s.string()),
    expiresAt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
