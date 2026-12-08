import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountAssociationsListElement = {
  /** The associating array of account IDs. */
  accountId?: string;
  /** The Billing Group Arn that the linked account is associated to. */
  billingGroupArn?: string;
  /** The Amazon Web Services account name. */
  accountName?: string;
  /** The Amazon Web Services account email. */
  accountEmail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAssociationsListElementSchema: Schema<AccountAssociationsListElement> =
  s.object<AccountAssociationsListElement>(
    {
      accountId: s.optional(s.string()),
      billingGroupArn: s.optional(s.string()),
      accountName: s.optional(s.string()),
      accountEmail: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        billingGroupArn: "BillingGroupArn",
        accountName: "AccountName",
        accountEmail: "AccountEmail",
      },
    },
    { additionalProperties: s.json() },
  );
