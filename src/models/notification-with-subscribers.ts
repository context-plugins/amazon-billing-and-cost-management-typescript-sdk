import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetsSubscriberSchema, type BudgetsSubscriber } from "./budgets-subscriber.js";
import { notificationSchema, type Notification } from "./notification.js";

export type NotificationWithSubscribers = {
  notification: Notification;
  /** A list of subscribers who are subscribed to this notification. */
  subscribers: BudgetsSubscriber[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationWithSubscribersSchema: Schema<NotificationWithSubscribers> =
  s.object<NotificationWithSubscribers>(
    {
      notification: notificationSchema,
      subscribers: s.array(s.lazy(() => budgetsSubscriberSchema)),
      _keysMap: {
        notification: "Notification",
        subscribers: "Subscribers",
      },
    },
    { additionalProperties: s.json() },
  );
