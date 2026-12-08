import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateAccountsOutput = {
  /**
   * The Amazon Resource Name (ARN) of the billing group that associates the array of account IDs.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateAccountsOutputSchema: Schema<AssociateAccountsOutput> =
  s.object<AssociateAccountsOutput>(
    {
      arn: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
