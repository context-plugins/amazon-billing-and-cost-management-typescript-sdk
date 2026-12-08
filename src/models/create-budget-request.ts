import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { budgetSchema, type Budget } from "./budget.js";
import {
  notificationWithSubscribersSchema,
  type NotificationWithSubscribers,
} from "./notification-with-subscribers.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";

export type CreateBudgetRequest = {
  /** The accountId that is associated with the budget. */
  accountId: string;
  budget: Budget;
  /**
   * A notification that you want to associate with a budget. A budget can have up to five
   * notifications, and each notification can have one SNS subscriber and up to 10 email
   * subscribers. If you include notifications and subscribers in your CreateBudget call, Amazon Web
   * Services creates the notifications and subscribers for you.
   */
  notificationsWithSubscribers?: NotificationWithSubscribers[];
  /**
   * An optional list of tags to associate with the specified budget. Each tag consists of a key and
   * a value, and each key must be unique for the resource.
   */
  resourceTags?: ResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBudgetRequestSchema: Schema<CreateBudgetRequest> = s.object<CreateBudgetRequest>(
  {
    accountId: s.string(),
    budget: budgetSchema,
    notificationsWithSubscribers: s.optional(s.array(s.lazy(() => notificationWithSubscribersSchema))),
    resourceTags: s.optional(s.array(s.lazy(() => resourceTagSchema))),
    _keysMap: {
      accountId: "AccountId",
      budget: "Budget",
      notificationsWithSubscribers: "NotificationsWithSubscribers",
      resourceTags: "ResourceTags",
    },
  },
  { additionalProperties: s.json() },
);
