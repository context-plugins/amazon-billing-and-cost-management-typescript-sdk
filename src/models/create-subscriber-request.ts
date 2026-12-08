import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetsSubscriberSchema, type BudgetsSubscriber } from "./budgets-subscriber.js";
import { notificationSchema, type Notification } from "./notification.js";

export type CreateSubscriberRequest = {
  /** The accountId that is associated with the budget that you want to create a subscriber for. */
  accountId: string;
  /**
   * The name of the budget that you want to subscribe to. Budget names must be unique within an
   * account.
   */
  budgetName: string;
  notification: Notification;
  subscriber: BudgetsSubscriber;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSubscriberRequestSchema: Schema<CreateSubscriberRequest> =
  s.object<CreateSubscriberRequest>(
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
