import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billIntervalSchema, type BillInterval } from "./bill-interval.js";
import { groupSharingPreferenceSchema, type GroupSharingPreference } from "./group-sharing-preference.js";
import {
  statusUpdateBillScenarioResponseSchema,
  type StatusUpdateBillScenarioResponse,
} from "./status-update-bill-scenario-response.js";

export type UpdateBillScenarioResponse = {
  /** The unique identifier of the updated bill scenario. */
  id: string;
  /** The updated name of the bill scenario. */
  name?: string;
  billInterval?: BillInterval;
  /** The current status of the updated bill scenario. */
  status?: StatusUpdateBillScenarioResponse;
  /** The timestamp when the bill scenario was originally created. */
  createdAt?: string;
  /** The updated expiration timestamp for the bill scenario. */
  expiresAt?: string;
  /** An error message if the bill scenario update failed. */
  failureMessage?: string;
  /** The setting for the reserved instance and savings plan group sharing used in this estimate. */
  groupSharingPreference?: GroupSharingPreference;
  /** The arn of the cost category used in the reserved and prioritized group sharing. */
  costCategoryGroupSharingPreferenceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillScenarioResponseSchema: Schema<UpdateBillScenarioResponse> =
  s.object<UpdateBillScenarioResponse>(
    {
      id: s.string(),
      name: s.optional(s.string()),
      billInterval: s.optional(s.lazy(() => billIntervalSchema)),
      status: s.optional(s.lazy(() => statusUpdateBillScenarioResponseSchema)),
      createdAt: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
      failureMessage: s.optional(s.string()),
      groupSharingPreference: s.optional(s.lazy(() => groupSharingPreferenceSchema)),
      costCategoryGroupSharingPreferenceArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
