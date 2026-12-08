import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentOptionSchema, type PaymentOption } from "./payment-option.js";
import { savingsPlansTypeSchema, type SavingsPlansType } from "./savings-plans-type.js";
import { termInYearsSchema, type TermInYears } from "./term-in-years.js";

export type SavingsPlans = {
  /** The payment option for the Savings Plans commitment. */
  paymentOption?: PaymentOption;
  /** The Savings Plans type. */
  savingsPlansType?: SavingsPlansType;
  /** The Region associated with the Savings Plans commitment. */
  region?: string;
  /** The instance family of the Savings Plans commitment. */
  instanceFamily?: string;
  /** The term that you want the Savings Plans commitment for. */
  termInYears?: TermInYears;
  /** The Savings Plans commitment. */
  savingsPlansCommitment?: number;
  /** The unique ID that's used to distinguish Savings Plans commitments from one another. */
  offeringId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansSchema: Schema<SavingsPlans> = s.object<SavingsPlans>(
  {
    paymentOption: s.optional(s.lazy(() => paymentOptionSchema)),
    savingsPlansType: s.optional(s.lazy(() => savingsPlansTypeSchema)),
    region: s.optional(s.string()),
    instanceFamily: s.optional(s.string()),
    termInYears: s.optional(s.lazy(() => termInYearsSchema)),
    savingsPlansCommitment: s.optional(s.float64()),
    offeringId: s.optional(s.string()),
    _keysMap: {
      paymentOption: "PaymentOption",
      savingsPlansType: "SavingsPlansType",
      region: "Region",
      instanceFamily: "InstanceFamily",
      termInYears: "TermInYears",
      savingsPlansCommitment: "SavingsPlansCommitment",
      offeringId: "OfferingId",
    },
  },
  { additionalProperties: s.json() },
);
