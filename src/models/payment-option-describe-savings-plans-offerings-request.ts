import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PaymentOptionDescribeSavingsPlansOfferingsRequest = {
  AllUpfront: "All Upfront",
  PartialUpfront: "Partial Upfront",
  NoUpfront: "No Upfront",
} as const;
export type PaymentOptionDescribeSavingsPlansOfferingsRequest =
  | (typeof PaymentOptionDescribeSavingsPlansOfferingsRequest)[keyof typeof PaymentOptionDescribeSavingsPlansOfferingsRequest]
  | (string & {});

export const paymentOptionDescribeSavingsPlansOfferingsRequestSchema: EnumSchema<PaymentOptionDescribeSavingsPlansOfferingsRequest> =
  s.enumOf<PaymentOptionDescribeSavingsPlansOfferingsRequest>(
    PaymentOptionDescribeSavingsPlansOfferingsRequest,
  );
