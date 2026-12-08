import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computationPreferenceSchema, type ComputationPreference } from "./computation-preference.js";
import { statusActiveSchema, type StatusActive } from "./status-active.js";
import {
  updateBillingGroupAccountGroupingSchema,
  type UpdateBillingGroupAccountGrouping,
} from "./update-billing-group-account-grouping.js";

export type UpdateBillingGroupRequest = {
  /** The Amazon Resource Name (ARN) of the billing group being updated. */
  arn: string;
  /** The name of the billing group. The names must be unique to each billing group. */
  name?: string;
  /** The status of the billing group. Only one of the valid values can be used. */
  status?: StatusActive;
  computationPreference?: ComputationPreference;
  /** A description of the billing group. */
  description?: string;
  accountGrouping?: UpdateBillingGroupAccountGrouping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateBillingGroupRequestSchema: Schema<UpdateBillingGroupRequest> =
  s.object<UpdateBillingGroupRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusActiveSchema)),
      computationPreference: s.optional(s.lazy(() => computationPreferenceSchema)),
      description: s.optional(s.string()),
      accountGrouping: s.optional(s.lazy(() => updateBillingGroupAccountGroupingSchema)),
      _keysMap: {
        arn: "Arn",
        name: "Name",
        status: "Status",
        computationPreference: "ComputationPreference",
        description: "Description",
        accountGrouping: "AccountGrouping",
      },
    },
    { additionalProperties: s.json() },
  );
