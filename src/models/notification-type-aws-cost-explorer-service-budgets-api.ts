import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the notification is for how much you have spent (ACTUAL) or for how much that
 * you're forecasted to spend (FORECASTED).
 */
export const NotificationTypeAwsCostExplorerServiceBudgetsApi = {
  Actual: "ACTUAL",
  Forecasted: "FORECASTED",
} as const;
export type NotificationTypeAwsCostExplorerServiceBudgetsApi =
  | (typeof NotificationTypeAwsCostExplorerServiceBudgetsApi)[keyof typeof NotificationTypeAwsCostExplorerServiceBudgetsApi]
  | (string & {});

export const notificationTypeAwsCostExplorerServiceBudgetsApiSchema: EnumSchema<NotificationTypeAwsCostExplorerServiceBudgetsApi> =
  s.enumOf<NotificationTypeAwsCostExplorerServiceBudgetsApi>(
    NotificationTypeAwsCostExplorerServiceBudgetsApi,
  );
