import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { multiplierTypeSchema, type MultiplierType } from "./multiplier-type.js";

export type InvestmentMultiplier = {
  /**
   * The multiplier value, expressed as a decimal string to preserve precision. The value is digits
   * with an optional decimal point and is 1–1000 characters. The terms of the contract define this
   * value.
   */
  value: string;
  /**
   * The unit of the attestation input that the multiplier applies to, such as workloads migrated.
   * This value is 1–1000 characters. The terms of the contract define this value.
   */
  investmentAttestationInputUnit: string;
  /**
   * The type of the multiplier. A value of PERCENTAGE applies a percentage of a value. A value of
   * CURRENCY_AMOUNT applies a currency amount per unit of attestation input. The terms of the
   * contract define this value.
   */
  multiplierType: MultiplierType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investmentMultiplierSchema: Schema<InvestmentMultiplier> = s.object<InvestmentMultiplier>(
  {
    value: s.string(),
    investmentAttestationInputUnit: s.string(),
    multiplierType: multiplierTypeSchema,
  },
  { additionalProperties: s.json() },
);
