import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationSchema, type Notification } from "./notification.js";

export type DescribeNotificationsForBudgetResponse = {
  /** A list of notifications that are associated with a budget. */
  notifications?: Notification[];
  /**
   * The pagination token in the service response that indicates the next set of results that you
   * can retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNotificationsForBudgetResponseSchema: Schema<DescribeNotificationsForBudgetResponse> =
  s.object<DescribeNotificationsForBudgetResponse>(
    {
      notifications: s.optional(s.array(s.lazy(() => notificationSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        notifications: "Notifications",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
