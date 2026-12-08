import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { notificationSchema, type Notification } from "./notification.js";

export type DescribeSubscribersForNotificationRequest = {
  /**
   * The accountId that is associated with the budget whose subscribers you want descriptions of.
   */
  accountId: string;
  /** The name of the budget whose subscribers you want descriptions of. */
  budgetName: string;
  notification: Notification;
  /** An optional integer that represents how many entries a paginated response contains. */
  maxResults?: number;
  /**
   * The pagination token that you include in your request to indicate the next set of results that
   * you want to retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSubscribersForNotificationRequestSchema: Schema<DescribeSubscribersForNotificationRequest> =
  s.object<DescribeSubscribersForNotificationRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      notification: notificationSchema,
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        notification: "Notification",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
