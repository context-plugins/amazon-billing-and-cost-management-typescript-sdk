import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billEstimateCostSummarySchema, type BillEstimateCostSummary } from "./bill-estimate-cost-summary.js";
import { billIntervalSchema, type BillInterval } from "./bill-interval.js";
import { groupSharingPreferenceSchema, type GroupSharingPreference } from "./group-sharing-preference.js";
import {
  statusAwsCostExplorerServiceBillEstimateApiSchema,
  type StatusAwsCostExplorerServiceBillEstimateApi,
} from "./status-aws-cost-explorer-service-bill-estimate-api.js";

export type GetBillEstimateResponse = {
  /** The unique identifier of the retrieved bill estimate. */
  id: string;
  /** The name of the retrieved bill estimate. */
  name?: string;
  /** The current status of the bill estimate. */
  status?: StatusAwsCostExplorerServiceBillEstimateApi;
  /** An error message if the bill estimate retrieval failed. */
  failureMessage?: string;
  billInterval?: BillInterval;
  costSummary?: BillEstimateCostSummary;
  /** The timestamp when the bill estimate was created. */
  createdAt?: string;
  /** The timestamp when the bill estimate will expire. */
  expiresAt?: string;
  /** The setting for the reserved instance and savings plan group sharing used in this estimate. */
  groupSharingPreference?: GroupSharingPreference;
  /** The arn of the cost category used in the reserved and prioritized group sharing. */
  costCategoryGroupSharingPreferenceArn?: string;
  /** Timestamp of the effective date of the cost category used in the group sharing settings. */
  costCategoryGroupSharingPreferenceEffectiveDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBillEstimateResponseSchema: Schema<GetBillEstimateResponse> =
  s.object<GetBillEstimateResponse>(
    {
      id: s.string(),
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsCostExplorerServiceBillEstimateApiSchema)),
      failureMessage: s.optional(s.string()),
      billInterval: s.optional(s.lazy(() => billIntervalSchema)),
      costSummary: s.optional(s.lazy(() => billEstimateCostSummarySchema)),
      createdAt: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
      groupSharingPreference: s.optional(s.lazy(() => groupSharingPreferenceSchema)),
      costCategoryGroupSharingPreferenceArn: s.optional(s.string()),
      costCategoryGroupSharingPreferenceEffectiveDate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
