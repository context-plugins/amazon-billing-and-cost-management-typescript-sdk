import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChargeAccount = {
  /** The account ID. */
  accountId: string;
  /**
   * The percentage of the total Support charge allocated to this account. This is 0.0 when
   * supportAllocationMethod = Proportional.
   */
  chargePercentage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chargeAccountSchema: Schema<ChargeAccount> = s.object<ChargeAccount>(
  {
    accountId: s.string(),
    chargePercentage: s.string(),
  },
  { additionalProperties: s.json() },
);
