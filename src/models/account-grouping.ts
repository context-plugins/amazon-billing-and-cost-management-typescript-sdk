import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountGrouping = {
  /**
   * The account IDs that make up the billing group. Account IDs must be a part of the consolidated
   * billing family, and not associated with another billing group.
   */
  linkedAccountIds?: string[];
  /**
   * Specifies if this billing group will automatically associate newly added Amazon Web Services
   * accounts that join your consolidated billing family.
   */
  autoAssociate?: boolean;
  /**
   * The Amazon Resource Name (ARN) that identifies the transfer relationship owned by the Bill
   * Transfer account (caller account). When specified, the PrimaryAccountId is no longer required.
   */
  responsibilityTransferArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountGroupingSchema: Schema<AccountGrouping> = s.object<AccountGrouping>(
  {
    linkedAccountIds: s.optional(s.array(s.string())),
    autoAssociate: s.optional(s.boolean()),
    responsibilityTransferArn: s.optional(s.string()),
    _keysMap: {
      linkedAccountIds: "LinkedAccountIds",
      autoAssociate: "AutoAssociate",
      responsibilityTransferArn: "ResponsibilityTransferArn",
    },
  },
  { additionalProperties: s.json() },
);
