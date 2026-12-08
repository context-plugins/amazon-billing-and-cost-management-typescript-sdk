import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSharingPreferenceSchema, type GroupSharingPreference } from "./group-sharing-preference.js";

export type CreateBillScenarioRequest = {
  /** A descriptive name for the bill scenario. */
  name: string;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** The tags to apply to the bill scenario. */
  tags?: Record<string, string>;
  /** The setting for the reserved instance and savings plan group sharing used in this estimate. */
  groupSharingPreference?: GroupSharingPreference;
  /** The arn of the cost category used in the reserved and prioritized group sharing. */
  costCategoryGroupSharingPreferenceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBillScenarioRequestSchema: Schema<CreateBillScenarioRequest> =
  s.object<CreateBillScenarioRequest>(
    {
      name: s.string(),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      groupSharingPreference: s.optional(s.lazy(() => groupSharingPreferenceSchema)),
      costCategoryGroupSharingPreferenceArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
