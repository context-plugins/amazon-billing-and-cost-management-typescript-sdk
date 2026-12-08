import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option for the Savings Plans commitment. */
export const PaymentOption = {
  NoUpfront: "NO_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
  AllUpfront: "ALL_UPFRONT",
  LightUtilization: "LIGHT_UTILIZATION",
  MediumUtilization: "MEDIUM_UTILIZATION",
  HeavyUtilization: "HEAVY_UTILIZATION",
} as const;
export type PaymentOption = (typeof PaymentOption)[keyof typeof PaymentOption] | (string & {});

export const paymentOptionSchema: EnumSchema<PaymentOption> = s.enumOf<PaymentOption>(PaymentOption);
