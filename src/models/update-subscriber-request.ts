import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetsSubscriberSchema, type BudgetsSubscriber } from "./budgets-subscriber.js";
import { notificationSchema, type Notification } from "./notification.js";

export type UpdateSubscriberRequest = {
  /** The accountId that is associated with the budget whose subscriber you want to update. */
  accountId: string;
  /** The name of the budget whose subscriber you want to update. */
  budgetName: string;
  notification: Notification;
  oldSubscriber: BudgetsSubscriber;
  newSubscriber: BudgetsSubscriber;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSubscriberRequestSchema: Schema<UpdateSubscriberRequest> =
  s.object<UpdateSubscriberRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      notification: notificationSchema,
      oldSubscriber: budgetsSubscriberSchema,
      newSubscriber: budgetsSubscriberSchema,
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        notification: "Notification",
        oldSubscriber: "OldSubscriber",
        newSubscriber: "NewSubscriber",
      },
    },
    { additionalProperties: s.json() },
  );
