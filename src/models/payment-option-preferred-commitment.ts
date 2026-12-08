import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The preferred upfront payment structure for commitments. If the value is null, it will default to
 * AllUpfront (highest savings) where applicable.
 */
export const PaymentOptionPreferredCommitment = {
  AllUpfront: "AllUpfront",
  PartialUpfront: "PartialUpfront",
  NoUpfront: "NoUpfront",
} as const;
export type PaymentOptionPreferredCommitment =
  | (typeof PaymentOptionPreferredCommitment)[keyof typeof PaymentOptionPreferredCommitment]
  | (string & {});

export const paymentOptionPreferredCommitmentSchema: EnumSchema<PaymentOptionPreferredCommitment> =
  s.enumOf<PaymentOptionPreferredCommitment>(PaymentOptionPreferredCommitment);
