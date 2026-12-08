import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencyCnySchema, type CurrencyCny } from "./currency-cny.js";
import {
  paymentOptionEnumAllUpfrontSchema,
  type PaymentOptionEnumAllUpfront,
} from "./payment-option-enum-all-upfront.js";
import { planTypeSchema, type PlanType } from "./plan-type.js";
import {
  productTypeVariantKqplasSchema,
  type ProductTypeVariantKqplas,
} from "./product-type-variant-kqplas.js";
import {
  savingsPlanOfferingPropertySchema,
  type SavingsPlanOfferingProperty,
} from "./savings-plan-offering-property.js";

export type SavingsPlanOffering = {
  /** The ID of the offering. */
  offeringId?: string;
  /** The product type. */
  productTypes?: ProductTypeVariantKqplas[];
  /** The plan type. */
  planType?: PlanType;
  /** The description. */
  description?: string;
  /** The payment option. */
  paymentOption?: PaymentOptionEnumAllUpfront;
  /** The duration, in seconds. */
  durationSeconds?: number;
  /** The currency. */
  currency?: CurrencyCny;
  /** The service. */
  serviceCode?: string;
  /** The usage details of the line item in the billing report. */
  usageType?: string;
  /** The specific Amazon Web Services operation for the line item in the billing report. */
  operation?: string;
  /** The properties. */
  properties?: SavingsPlanOfferingProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanOfferingSchema: Schema<SavingsPlanOffering> = s.object<SavingsPlanOffering>(
  {
    offeringId: s.optional(s.string()),
    productTypes: s.optional(s.array(s.lazy(() => productTypeVariantKqplasSchema))),
    planType: s.optional(s.lazy(() => planTypeSchema)),
    description: s.optional(s.string()),
    paymentOption: s.optional(s.lazy(() => paymentOptionEnumAllUpfrontSchema)),
    durationSeconds: s.optional(s.int()),
    currency: s.optional(s.lazy(() => currencyCnySchema)),
    serviceCode: s.optional(s.string()),
    usageType: s.optional(s.string()),
    operation: s.optional(s.string()),
    properties: s.optional(s.array(s.lazy(() => savingsPlanOfferingPropertySchema))),
  },
  { additionalProperties: s.json() },
);
