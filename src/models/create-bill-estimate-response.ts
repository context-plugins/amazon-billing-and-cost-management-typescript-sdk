import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billEstimateCostSummarySchema, type BillEstimateCostSummary } from "./bill-estimate-cost-summary.js";
import { billIntervalSchema, type BillInterval } from "./bill-interval.js";
import { groupSharingPreferenceSchema, type GroupSharingPreference } from "./group-sharing-preference.js";
import {
  statusCreateBillEstimateResponseSchema,
  type StatusCreateBillEstimateResponse,
} from "./status-create-bill-estimate-response.js";

export type CreateBillEstimateResponse = {
  /** The unique identifier of your newly created Bill estimate. */
  id: string;
  /** The name of your newly created Bill estimate. */
  name?: string;
  /**
   * The status of your newly created Bill estimate. Bill estimate creation can take anywhere
   * between 8 to 12 hours. The status will allow you to identify when the Bill estimate is complete
   * or has failed.
   */
  status?: StatusCreateBillEstimateResponse;
  /** This attribute provides the reason if a Bill estimate result generation fails. */
  failureMessage?: string;
  billInterval?: BillInterval;
  costSummary?: BillEstimateCostSummary;
  /**
   * The timestamp of when the Bill estimate create process was started (not when it successfully
   * completed or failed).
   */
  createdAt?: string;
  /**
   * The timestamp of when the Bill estimate will expire. A Bill estimate becomes inaccessible after
   * expiration.
   */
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

export const createBillEstimateResponseSchema: Schema<CreateBillEstimateResponse> =
  s.object<CreateBillEstimateResponse>(
    {
      id: s.string(),
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusCreateBillEstimateResponseSchema)),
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
