import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateAccountsRequest = {
  /**
   * The Amazon Resource Name (ARN) of the billing group that the array of account IDs will
   * disassociate from.
   */
  arn: string;
  /** The array of account IDs to disassociate. */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateAccountsRequestSchema: Schema<DisassociateAccountsRequest> =
  s.object<DisassociateAccountsRequest>(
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
