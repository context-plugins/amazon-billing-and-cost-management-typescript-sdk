import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContractAccount = {
  /** The account ID. */
  accountId: string;
  /**
   * When true, Support charges are calculated on charges before private discounts. When false, they
   * are calculated after private discounts.
   */
  isGdn: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contractAccountSchema: Schema<ContractAccount> = s.object<ContractAccount>(
  {
    accountId: s.string(),
    isGdn: s.boolean(),
  },
  { additionalProperties: s.json() },
);
