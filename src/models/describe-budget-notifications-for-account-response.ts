import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  budgetNotificationsForAccountSchema,
  type BudgetNotificationsForAccount,
} from "./budget-notifications-for-account.js";

export type DescribeBudgetNotificationsForAccountResponse = {
  /** A list of budget names and associated notifications for an account. */
  budgetNotificationsForAccount?: BudgetNotificationsForAccount[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeBudgetNotificationsForAccountResponseSchema: Schema<DescribeBudgetNotificationsForAccountResponse> =
  s.object<DescribeBudgetNotificationsForAccountResponse>(
    {
      budgetNotificationsForAccount: s.optional(s.array(s.lazy(() => budgetNotificationsForAccountSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        budgetNotificationsForAccount: "BudgetNotificationsForAccount",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
