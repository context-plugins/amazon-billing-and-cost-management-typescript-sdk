import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAccountAssociationsFilter = {
  /**
   * MONITORED: linked accounts that are associated to billing groups. UNMONITORED: linked accounts
   * that are not associated to billing groups. Billing Group Arn: linked accounts that are
   * associated to the provided Billing Group Arn.
   */
  association?: string;
  /** The Amazon Web Services account ID to filter on. */
  accountId?: string;
  /**
   * The list of Amazon Web Services IDs to retrieve their associated billing group for a given time
   * range.
   */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountAssociationsFilterSchema: Schema<ListAccountAssociationsFilter> =
  s.object<ListAccountAssociationsFilter>(
    {
      association: s.optional(s.string()),
      accountId: s.optional(s.string()),
      accountIds: s.optional(s.array(s.string())),
      _keysMap: {
        association: "Association",
        accountId: "AccountId",
        accountIds: "AccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
