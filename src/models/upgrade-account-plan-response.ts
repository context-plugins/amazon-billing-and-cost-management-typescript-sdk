import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountPlanStatusUpgradeAccountPlanResponseSchema,
  type AccountPlanStatusUpgradeAccountPlanResponse,
} from "./account-plan-status-upgrade-account-plan-response.js";
import {
  accountPlanTypeUpgradeAccountPlanResponseSchema,
  type AccountPlanTypeUpgradeAccountPlanResponse,
} from "./account-plan-type-upgrade-account-plan-response.js";

export type UpgradeAccountPlanResponse = {
  /** A unique identifier that identifies the account. */
  accountId: string;
  /** The type of plan for the account. */
  accountPlanType: AccountPlanTypeUpgradeAccountPlanResponse;
  /** This indicates the latest state of the account plan within its lifecycle. */
  accountPlanStatus: AccountPlanStatusUpgradeAccountPlanResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upgradeAccountPlanResponseSchema: Schema<UpgradeAccountPlanResponse> =
  s.object<UpgradeAccountPlanResponse>(
    {
      accountId: s.string(),
      accountPlanType: accountPlanTypeUpgradeAccountPlanResponseSchema,
      accountPlanStatus: accountPlanStatusUpgradeAccountPlanResponseSchema,
    },
    { additionalProperties: s.json() },
  );
