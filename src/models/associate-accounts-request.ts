import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateAccountsRequest = {
  /**
   * The Amazon Resource Name (ARN) of the billing group that associates the array of account IDs.
   */
  arn: string;
  /** The associating array of account IDs. */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAccountsRequestSchema: Schema<AssociateAccountsRequest> =
  s.object<AssociateAccountsRequest>(
    {
      arn: s.string(),
      accountIds: s.array(s.string()),
      _keysMap: {
        arn: "Arn",
        accountIds: "AccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
