import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { billIntervalSchema, type BillInterval } from "./bill-interval.js";
import { groupSharingPreferenceSchema, type GroupSharingPreference } from "./group-sharing-preference.js";
import {
  statusAwsCostExplorerServiceBillScenarioApiSchema,
  type StatusAwsCostExplorerServiceBillScenarioApi,
} from "./status-aws-cost-explorer-service-bill-scenario-api.js";

export type CreateBillScenarioResponse = {
  /** The unique identifier for the created bill scenario. */
  id: string;
  /** The name of the created bill scenario. */
  name?: string;
  billInterval?: BillInterval;
  /** The current status of the bill scenario. */
  status?: StatusAwsCostExplorerServiceBillScenarioApi;
  /** The timestamp when the bill scenario was created. */
  createdAt?: string;
  /** The timestamp when the bill scenario will expire. */
  expiresAt?: string;
  /** An error message if the bill scenario creation failed. */
  failureMessage?: string;
  /** The setting for the reserved instance and savings plan group sharing used in this estimate. */
  groupSharingPreference?: GroupSharingPreference;
  /** The arn of the cost category used in the reserved and prioritized group sharing. */
  costCategoryGroupSharingPreferenceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBillScenarioResponseSchema: Schema<CreateBillScenarioResponse> =
  s.object<CreateBillScenarioResponse>(
    {
      id: s.string(),
      name: s.optional(s.string()),
      billInterval: s.optional(s.lazy(() => billIntervalSchema)),
      status: s.optional(s.lazy(() => statusAwsCostExplorerServiceBillScenarioApiSchema)),
      createdAt: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
      failureMessage: s.optional(s.string()),
      groupSharingPreference: s.optional(s.lazy(() => groupSharingPreferenceSchema)),
      costCategoryGroupSharingPreferenceArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
