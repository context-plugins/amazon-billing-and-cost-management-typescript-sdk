import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetsSubscriberSchema, type BudgetsSubscriber } from "./budgets-subscriber.js";
import { notificationSchema, type Notification } from "./notification.js";

export type CreateNotificationRequest = {
  /**
   * The accountId that is associated with the budget that you want to create a notification for.
   */
  accountId: string;
  /**
   * The name of the budget that you want Amazon Web Services to notify you about. Budget names must
   * be unique within an account.
   */
  budgetName: string;
  notification: Notification;
  /**
   * A list of subscribers that you want to associate with the notification. Each notification can
   * have one SNS subscriber and up to 10 email subscribers.
   */
  subscribers: BudgetsSubscriber[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNotificationRequestSchema: Schema<CreateNotificationRequest> =
  s.object<CreateNotificationRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      notification: notificationSchema,
      subscribers: s.array(s.lazy(() => budgetsSubscriberSchema)),
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        notification: "Notification",
        subscribers: "Subscribers",
      },
    },
    { additionalProperties: s.json() },
  );
