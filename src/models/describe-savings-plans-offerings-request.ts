import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencyDescribeSavingsPlansOfferingsRequestSchema,
  type CurrencyDescribeSavingsPlansOfferingsRequest,
} from "./currency-describe-savings-plans-offerings-request.js";
import {
  paymentOptionDescribeSavingsPlansOfferingsRequestSchema,
  type PaymentOptionDescribeSavingsPlansOfferingsRequest,
} from "./payment-option-describe-savings-plans-offerings-request.js";
import {
  planTypeDescribeSavingsPlansOfferingsRequestSchema,
  type PlanTypeDescribeSavingsPlansOfferingsRequest,
} from "./plan-type-describe-savings-plans-offerings-request.js";
import { productTypeSchema, type ProductType } from "./product-type.js";
import {
  savingsPlanOfferingFilterElementSchema,
  type SavingsPlanOfferingFilterElement,
} from "./savings-plan-offering-filter-element.js";

export type DescribeSavingsPlansOfferingsRequest = {
  /** The IDs of the offerings. */
  offeringIds?: string[];
  /** The payment options. */
  paymentOptions?: PaymentOptionDescribeSavingsPlansOfferingsRequest[];
  /** The product type. */
  productType?: ProductType;
  /** The plan types. */
  planTypes?: PlanTypeDescribeSavingsPlansOfferingsRequest[];
  /** The duration, in seconds. */
  durations?: number[];
  /** The currencies. */
  currencies?: CurrencyDescribeSavingsPlansOfferingsRequest[];
  /** The descriptions. */
  descriptions?: string[];
  /** The services. */
  serviceCodes?: string[];
  /** The usage details of the line item in the billing report. */
  usageTypes?: string[];
  /** The specific Amazon Web Services operation for the line item in the billing report. */
  operations?: string[];
  /** The filters. */
  filters?: SavingsPlanOfferingFilterElement[];
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return with a single call. To retrieve additional results,
   * make another call with the returned token value.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSavingsPlansOfferingsRequestSchema: Schema<DescribeSavingsPlansOfferingsRequest> =
  s.object<DescribeSavingsPlansOfferingsRequest>(
    {
      offeringIds: s.optional(s.array(s.string())),
      paymentOptions: s.optional(
        s.array(s.lazy(() => paymentOptionDescribeSavingsPlansOfferingsRequestSchema)),
      ),
      productType: s.optional(s.lazy(() => productTypeSchema)),
      planTypes: s.optional(s.array(s.lazy(() => planTypeDescribeSavingsPlansOfferingsRequestSchema))),
      durations: s.optional(s.array(s.int())),
      currencies: s.optional(s.array(s.lazy(() => currencyDescribeSavingsPlansOfferingsRequestSchema))),
      descriptions: s.optional(s.array(s.string())),
      serviceCodes: s.optional(s.array(s.string())),
      usageTypes: s.optional(s.array(s.string())),
      operations: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => savingsPlanOfferingFilterElementSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
