import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activityRewardSchema, type ActivityReward } from "./activity-reward.js";
import {
  statusGetAccountActivityResponseSchema,
  type StatusGetAccountActivityResponse,
} from "./status-get-account-activity-response.js";

export type GetAccountActivityResponse = {
  /** A unique identifier that identifies the activity. */
  activityId: string;
  /** A short activity title. */
  title: string;
  /** Provides detailed information about the activity and its expected outcomes. */
  description: string;
  /** The current activity status. */
  status: StatusGetAccountActivityResponse;
  /** The URL resource that provides guidance on activity requirements and completion. */
  instructionsUrl: string;
  /** Exactly one member is set. */
  reward: ActivityReward;
  /** The estimated time to complete the activity. This is the duration in minutes. */
  estimatedTimeToCompleteInMinutes?: number;
  /** The time by which the activity must be completed to receive a reward. */
  expiresAt?: string;
  /**
   * The timestamp when the activity started. This field appears only for activities in the
   * IN_PROGRESS or COMPLETED states.
   */
  startedAt?: string;
  /**
   * The timestamp when the activity is completed. This field appears only for activities in the
   * COMPLETED state.
   */
  completedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountActivityResponseSchema: Schema<GetAccountActivityResponse> =
  s.object<GetAccountActivityResponse>(
    {
      activityId: s.string(),
      title: s.string(),
      description: s.string(),
      status: statusGetAccountActivityResponseSchema,
      instructionsUrl: s.string(),
      reward: activityRewardSchema,
      estimatedTimeToCompleteInMinutes: s.optional(s.int()),
      expiresAt: s.optional(s.string()),
      startedAt: s.optional(s.string()),
      completedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
