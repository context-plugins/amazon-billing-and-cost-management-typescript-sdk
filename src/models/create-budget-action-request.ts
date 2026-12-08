import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionThresholdSchema, type ActionThreshold } from "./action-threshold.js";
import { actionTypeSchema, type ActionType } from "./action-type.js";
import { approvalModelSchema, type ApprovalModel } from "./approval-model.js";
import { budgetsSubscriberSchema, type BudgetsSubscriber } from "./budgets-subscriber.js";
import { definitionSchema, type Definition } from "./definition.js";
import { notificationTypeSchema, type NotificationType } from "./notification-type.js";
import { resourceTagSchema, type ResourceTag } from "./resource-tag.js";

export type CreateBudgetActionRequest = {
  accountId: string;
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
  subscribers: BudgetsSubscriber[];
  /**
   * An optional list of tags to associate with the specified budget action. Each tag consists of a
   * key and a value, and each key must be unique for the resource.
   */
  resourceTags?: ResourceTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBudgetActionRequestSchema: Schema<CreateBudgetActionRequest> =
  s.object<CreateBudgetActionRequest>(
    {
      accountId: s.string(),
      budgetName: s.string(),
      notificationType: notificationTypeSchema,
      actionType: actionTypeSchema,
      actionThreshold: actionThresholdSchema,
      definition: definitionSchema,
      executionRoleArn: s.string(),
      approvalModel: approvalModelSchema,
      subscribers: s.array(s.lazy(() => budgetsSubscriberSchema)),
      resourceTags: s.optional(s.array(s.lazy(() => resourceTagSchema))),
      _keysMap: {
        accountId: "AccountId",
        budgetName: "BudgetName",
        notificationType: "NotificationType",
        actionType: "ActionType",
        actionThreshold: "ActionThreshold",
        definition: "Definition",
        executionRoleArn: "ExecutionRoleArn",
        approvalModel: "ApprovalModel",
        subscribers: "Subscribers",
        resourceTags: "ResourceTags",
      },
    },
    { additionalProperties: s.json() },
  );
