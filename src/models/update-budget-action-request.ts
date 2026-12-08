import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionThresholdSchema, type ActionThreshold } from "./action-threshold.js";
import { approvalModelSchema, type ApprovalModel } from "./approval-model.js";
import { budgetsSubscriberSchema, type BudgetsSubscriber } from "./budgets-subscriber.js";
import { definitionSchema, type Definition } from "./definition.js";
import { notificationTypeSchema, type NotificationType } from "./notification-type.js";

export type UpdateBudgetActionRequest = {
  accountId: string;
  budgetName: string;
  /** A system-generated universally unique identifier (UUID) for the action. */
  actionId: string;
  notificationType?: NotificationType;
  actionThreshold?: ActionThreshold;
  definition?: Definition;
  /**
   * The role passed for action execution and reversion. Roles and actions must be in the same
   * account.
   */
  executionRoleArn?: string;
  /** This specifies if the action needs manual or automatic approval. */
  approvalModel?: ApprovalModel;
  subscribers?: BudgetsSubscriber[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBudgetActionRequestSchema: Schema<UpdateBudgetActionRequest> =
  s.object<UpdateBudgetActionRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      actionId: s.string(),
      notificationType: s.optional(s.lazy(() => notificationTypeSchema)),
      actionThreshold: s.optional(s.lazy(() => actionThresholdSchema)),
      definition: s.optional(s.lazy(() => definitionSchema)),
      executionRoleArn: s.optional(s.string()),
      approvalModel: s.optional(s.lazy(() => approvalModelSchema)),
      subscribers: s.optional(s.array(s.lazy(() => budgetsSubscriberSchema))),
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        actionId: "ActionId",
        notificationType: "NotificationType",
        actionThreshold: "ActionThreshold",
        definition: "Definition",
        executionRoleArn: "ExecutionRoleArn",
        approvalModel: "ApprovalModel",
        subscribers: "Subscribers",
      },
    },
    { additionalProperties: s.json() },
  );
