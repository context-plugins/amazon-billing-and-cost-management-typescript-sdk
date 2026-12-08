import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountPlanTypeUpgradeAccountPlanRequestSchema,
  type AccountPlanTypeUpgradeAccountPlanRequest,
} from "./account-plan-type-upgrade-account-plan-request.js";

export type UpgradeAccountPlanRequest = {
  /**
   * The target account plan type. This makes it explicit about the change and latest value of the
   * accountPlanType.
   */
  accountPlanType: AccountPlanTypeUpgradeAccountPlanRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upgradeAccountPlanRequestSchema: Schema<UpgradeAccountPlanRequest> =
  s.object<UpgradeAccountPlanRequest>(
    {
      accountPlanType: accountPlanTypeUpgradeAccountPlanRequestSchema,
    },
    { additionalProperties: s.json() },
  );
