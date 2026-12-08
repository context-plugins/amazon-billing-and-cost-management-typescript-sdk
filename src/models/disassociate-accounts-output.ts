import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateAccountsOutput = {
  /**
   * The Amazon Resource Name (ARN) of the billing group that the array of account IDs is
   * disassociated from.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateAccountsOutputSchema: Schema<DisassociateAccountsOutput> =
  s.object<DisassociateAccountsOutput>(
    {
      arn: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
