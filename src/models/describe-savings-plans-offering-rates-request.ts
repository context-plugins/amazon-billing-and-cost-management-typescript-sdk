import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productSchema, type Product } from "./product.js";
import {
  savingsPlanOfferingRateFilterElementSchema,
  type SavingsPlanOfferingRateFilterElement,
} from "./savings-plan-offering-rate-filter-element.js";
import {
  savingsPlanPaymentOptionSchema,
  type SavingsPlanPaymentOption,
} from "./savings-plan-payment-option.js";
import {
  savingsPlanTypeDescribeSavingsPlansOfferingRatesRequestSchema,
  type SavingsPlanTypeDescribeSavingsPlansOfferingRatesRequest,
} from "./savings-plan-type-describe-savings-plans-offering-rates-request.js";
import {
  serviceCodeDescribeSavingsPlansOfferingRatesRequestSchema,
  type ServiceCodeDescribeSavingsPlansOfferingRatesRequest,
} from "./service-code-describe-savings-plans-offering-rates-request.js";

export type DescribeSavingsPlansOfferingRatesRequest = {
  /** The IDs of the offerings. */
  savingsPlanOfferingIds?: string[];
  /** The payment options. */
  savingsPlanPaymentOptions?: SavingsPlanPaymentOption[];
  /** The plan types. */
  savingsPlanTypes?: SavingsPlanTypeDescribeSavingsPlansOfferingRatesRequest[];
  /** The Amazon Web Services products. */
  products?: Product[];
  /** The services. */
  serviceCodes?: ServiceCodeDescribeSavingsPlansOfferingRatesRequest[];
  /** The usage details of the line item in the billing report. */
  usageTypes?: string[];
  /** The specific Amazon Web Services operation for the line item in the billing report. */
  operations?: string[];
  /** The filters. */
  filters?: SavingsPlanOfferingRateFilterElement[];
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

export const describeSavingsPlansOfferingRatesRequestSchema: Schema<DescribeSavingsPlansOfferingRatesRequest> =
  s.object<DescribeSavingsPlansOfferingRatesRequest>(
    {
      savingsPlanOfferingIds: s.optional(s.array(s.string())),
      savingsPlanPaymentOptions: s.optional(s.array(s.lazy(() => savingsPlanPaymentOptionSchema))),
      savingsPlanTypes: s.optional(
        s.array(s.lazy(() => savingsPlanTypeDescribeSavingsPlansOfferingRatesRequestSchema)),
      ),
      products: s.optional(s.array(s.lazy(() => productSchema))),
      serviceCodes: s.optional(
        s.array(s.lazy(() => serviceCodeDescribeSavingsPlansOfferingRatesRequestSchema)),
      ),
      usageTypes: s.optional(s.array(s.string())),
      operations: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => savingsPlanOfferingRateFilterElementSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
