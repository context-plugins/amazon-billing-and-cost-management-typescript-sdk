import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";
import { notificationStateSchema, type NotificationState } from "./notification-state.js";
import {
  notificationTypeNotificationSchema,
  type NotificationTypeNotification,
} from "./notification-type-notification.js";
import { thresholdTypeSchema, type ThresholdType } from "./threshold-type.js";

export type NotificationAwsCostExplorerServiceOperationsApi = {
  /**
   * Specifies whether the notification is for how much you have spent (ACTUAL) or for how much that
   * you're forecasted to spend (FORECASTED).
   */
  notificationType: NotificationTypeNotification;
  /** The comparison that's used for this notification. */
  comparisonOperator: ComparisonOperator;
  /**
   * The threshold that's associated with a notification. Thresholds are always a percentage, and
   * many customers find value being alerted between 50% - 200% of the budgeted amount. The maximum
   * limit for your threshold is 1,000,000% above the budgeted amount.
   */
  threshold: number;
  /**
   * The type of threshold for a notification. For ABSOLUTE_VALUE thresholds, Amazon Web Services
   * notifies you when you go over or are forecasted to go over your total cost threshold. For
   * PERCENTAGE thresholds, Amazon Web Services notifies you when you go over or are forecasted to
   * go over a certain percentage of your forecasted spend. For example, if you have a budget for
   * 200 dollars and you have a PERCENTAGE threshold of 80%, Amazon Web Services notifies you when
   * you go over 160 dollars.
   */
  thresholdType?: ThresholdType;
  /**
   * Specifies whether this notification is in alarm. If a budget notification is in the ALARM
   * state, you passed the set threshold for the budget.
   */
  notificationState?: NotificationState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationAwsCostExplorerServiceOperationsApiSchema: Schema<NotificationAwsCostExplorerServiceOperationsApi> =
  s.object<NotificationAwsCostExplorerServiceOperationsApi>(
    {
      notificationType: notificationTypeNotificationSchema,
      comparisonOperator: comparisonOperatorSchema,
      threshold: s.float64(),
      thresholdType: s.optional(s.lazy(() => thresholdTypeSchema)),
      notificationState: s.optional(s.lazy(() => notificationStateSchema)),
      _keysMap: {
        notificationType: "NotificationType",
        comparisonOperator: "ComparisonOperator",
        threshold: "Threshold",
        thresholdType: "ThresholdType",
        notificationState: "NotificationState",
      },
    },
    { additionalProperties: s.json() },
  );
