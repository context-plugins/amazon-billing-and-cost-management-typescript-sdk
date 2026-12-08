import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { activitySummarySchema, type ActivitySummary } from "./activity-summary.js";

export type ListAccountActivitiesResponse = {
  /** A brief information about the activities. */
  activities: ActivitySummary[];
  /**
   * The token to include in another request to get the next page of items. This value is null when
   * there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountActivitiesResponseSchema: Schema<ListAccountActivitiesResponse> =
  s.object<ListAccountActivitiesResponse>(
    {
      activities: s.array(s.lazy(() => activitySummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
