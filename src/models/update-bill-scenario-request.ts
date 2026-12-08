import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSharingPreferenceSchema, type GroupSharingPreference } from "./group-sharing-preference.js";

export type UpdateBillScenarioRequest = {
  /** The unique identifier of the bill scenario to update. */
  identifier: string;
  /** The new name for the bill scenario. */
  name?: string;
  /** The new expiration date for the bill scenario. */
  expiresAt?: string;
  /** The setting for the reserved instance and savings plan group sharing used in this estimate. */
  groupSharingPreference?: GroupSharingPreference;
  /** The arn of the cost category used in the reserved and prioritized group sharing. */
  costCategoryGroupSharingPreferenceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillScenarioRequestSchema: Schema<UpdateBillScenarioRequest> =
  s.object<UpdateBillScenarioRequest>(
    {
      identifier: s.string(),
      name: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
      groupSharingPreference: s.optional(s.lazy(() => groupSharingPreferenceSchema)),
      costCategoryGroupSharingPreferenceArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
