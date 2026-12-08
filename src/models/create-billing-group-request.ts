import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountGroupingSchema, type AccountGrouping } from "./account-grouping.js";
import { computationPreferenceSchema, type ComputationPreference } from "./computation-preference.js";

export type CreateBillingGroupRequest = {
  /** The billing group name. The names must be unique. */
  name: string;
  accountGrouping: AccountGrouping;
  computationPreference: ComputationPreference;
  /** The account ID that serves as the main account in a billing group. */
  primaryAccountId?: string;
  /** The description of the billing group. */
  description?: string;
  /**
   * A map that contains tag keys and tag values that are attached to a billing group. This feature
   * isn't available during the beta.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBillingGroupRequestSchema: Schema<CreateBillingGroupRequest> =
  s.object<CreateBillingGroupRequest>(
    {
      name: s.string(),
      accountGrouping: accountGroupingSchema,
      computationPreference: computationPreferenceSchema,
      primaryAccountId: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        accountGrouping: "AccountGrouping",
        computationPreference: "ComputationPreference",
        primaryAccountId: "PrimaryAccountId",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
