import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionThresholdSchema, type ActionThreshold } from "./action-threshold.js";
import { actionTypeSchema, type ActionType } from "./action-type.js";
import { approvalModelSchema, type ApprovalModel } from "./approval-model.js";
import { budgetsSubscriberSchema, type BudgetsSubscriber } from "./budgets-subscriber.js";
import { definitionSchema, type Definition } from "./definition.js";
import { notificationTypeSchema, type NotificationType } from "./notification-type.js";
import { statusActionSchema, type StatusAction } from "./status-action.js";

export type ActionAwsCostExplorerServiceOperationsApi = {
  /** A system-generated universally unique identifier (UUID) for the action. */
  actionId: string;
  budgetName: string;
  notificationType: NotificationType;
  /**
   * The type of action. This defines the type of tasks that can be carried out by this action. This
   * field also determines the format for definition.
   */
  actionType: ActionType;
  actionThreshold: ActionThreshold;
  definition: Definition;
  /**
   * The role passed for action execution and reversion. Roles and actions must be in the same
   * account.
   */
  executionRoleArn: string;
  /** This specifies if the action needs manual or automatic approval. */
  approvalModel: ApprovalModel;
  /** The status of the action. */
  status: StatusAction;
  subscribers: BudgetsSubscriber[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAwsCostExplorerServiceOperationsApiSchema: Schema<ActionAwsCostExplorerServiceOperationsApi> =
  s.object<ActionAwsCostExplorerServiceOperationsApi>(
    {
      actionId: s.string(),
      budgetName: s.string(),
      notificationType: notificationTypeSchema,
      actionType: actionTypeSchema,
      actionThreshold: actionThresholdSchema,
      definition: definitionSchema,
      executionRoleArn: s.string(),
      approvalModel: approvalModelSchema,
      status: statusActionSchema,
      subscribers: s.array(s.lazy(() => budgetsSubscriberSchema)),
      _keysMap: {
        actionId: "ActionId",
        budgetName: "BudgetName",
        notificationType: "NotificationType",
        actionType: "ActionType",
        actionThreshold: "ActionThreshold",
        definition: "Definition",
        executionRoleArn: "ExecutionRoleArn",
        approvalModel: "ApprovalModel",
        status: "Status",
        subscribers: "Subscribers",
      },
    },
    { additionalProperties: s.json() },
  );
