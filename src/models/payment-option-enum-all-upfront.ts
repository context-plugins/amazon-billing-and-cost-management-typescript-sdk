import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option. */
export const PaymentOptionEnumAllUpfront = {
  AllUpfront: "All Upfront",
  PartialUpfront: "Partial Upfront",
  NoUpfront: "No Upfront",
} as const;
export type PaymentOptionEnumAllUpfront =
  | (typeof PaymentOptionEnumAllUpfront)[keyof typeof PaymentOptionEnumAllUpfront]
  | (string & {});

export const paymentOptionEnumAllUpfrontSchema: EnumSchema<PaymentOptionEnumAllUpfront> =
  s.enumOf<PaymentOptionEnumAllUpfront>(PaymentOptionEnumAllUpfront);
