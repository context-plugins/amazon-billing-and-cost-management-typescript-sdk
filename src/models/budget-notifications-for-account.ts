import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationAwsCostExplorerServiceOperationsApiSchema,
  type NotificationAwsCostExplorerServiceOperationsApi,
} from "./notification-aws-cost-explorer-service-operations-api.js";

export type BudgetNotificationsForAccount = {
  notifications?: NotificationAwsCostExplorerServiceOperationsApi[];
  budgetName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const budgetNotificationsForAccountSchema: Schema<BudgetNotificationsForAccount> =
  s.object<BudgetNotificationsForAccount>(
    {
      notifications: s.optional(s.array(s.lazy(() => notificationAwsCostExplorerServiceOperationsApiSchema))),
      budgetName: s.optional(s.string()),
      _keysMap: {
        notifications: "Notifications",
        budgetName: "BudgetName",
      },
    },
    { additionalProperties: s.json() },
  );
