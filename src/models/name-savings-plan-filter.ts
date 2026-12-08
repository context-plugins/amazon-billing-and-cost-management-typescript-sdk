import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The filter name. */
export const NameSavingsPlanFilter = {
  Region: "region",
  Ec2InstanceFamily: "ec2-instance-family",
  Commitment: "commitment",
  Upfront: "upfront",
  Term: "term",
  SavingsPlanType: "savings-plan-type",
  PaymentOption: "payment-option",
  Start: "start",
  End: "end",
  InstanceFamily: "instance-family",
} as const;
export type NameSavingsPlanFilter =
  | (typeof NameSavingsPlanFilter)[keyof typeof NameSavingsPlanFilter]
  | (string & {});

export const nameSavingsPlanFilterSchema: EnumSchema<NameSavingsPlanFilter> =
  s.enumOf<NameSavingsPlanFilter>(NameSavingsPlanFilter);
