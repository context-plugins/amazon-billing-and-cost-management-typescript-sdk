import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetsSubscriberSchema, type BudgetsSubscriber } from "./budgets-subscriber.js";
import { notificationSchema, type Notification } from "./notification.js";

export type DeleteSubscriberRequest = {
  /** The accountId that is associated with the budget whose subscriber you want to delete. */
  accountId: string;
  /** The name of the budget whose subscriber you want to delete. */
  budgetName: string;
  notification: Notification;
  subscriber: BudgetsSubscriber;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSubscriberRequestSchema: Schema<DeleteSubscriberRequest> =
  s.object<DeleteSubscriberRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      notification: notificationSchema,
      subscriber: budgetsSubscriberSchema,
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        notification: "Notification",
        subscriber: "Subscriber",
      },
    },
    { additionalProperties: s.json() },
  );
