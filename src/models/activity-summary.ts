import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activityRewardSchema, type ActivityReward } from "./activity-reward.js";
import { statusActivitySummarySchema, type StatusActivitySummary } from "./status-activity-summary.js";

export type ActivitySummary = {
  /** A unique identifier that identifies the activity. */
  activityId: string;
  /** The title of the activity. */
  title: string;
  /** Exactly one member is set. */
  reward: ActivityReward;
  /** The current status of the activity. */
  status: StatusActivitySummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activitySummarySchema: Schema<ActivitySummary> = s.object<ActivitySummary>(
  {
    activityId: s.string(),
    title: s.string(),
    reward: activityRewardSchema,
    status: statusActivitySummarySchema,
  },
  { additionalProperties: s.json() },
);
