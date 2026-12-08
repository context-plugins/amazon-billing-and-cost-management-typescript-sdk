import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountPlanStatusSchema, type AccountPlanStatus } from "./account-plan-status.js";
import { accountPlanTypeSchema, type AccountPlanType } from "./account-plan-type.js";
import { monetaryAmountSchema, type MonetaryAmount } from "./monetary-amount.js";

export type GetAccountPlanStateResponse = {
  /** A unique identifier that identifies the account. */
  accountId: string;
  /** The plan type for the account. */
  accountPlanType: AccountPlanType;
  /** The current status for the account plan. */
  accountPlanStatus: AccountPlanStatus;
  accountPlanRemainingCredits?: MonetaryAmount;
  /** The timestamp for when the current account plan expires. */
  accountPlanExpirationDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountPlanStateResponseSchema: Schema<GetAccountPlanStateResponse> =
  s.object<GetAccountPlanStateResponse>(
    {
      accountId: s.string(),
      accountPlanType: accountPlanTypeSchema,
      accountPlanStatus: accountPlanStatusSchema,
      accountPlanRemainingCredits: s.optional(s.lazy(() => monetaryAmountSchema)),
      accountPlanExpirationDate: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
