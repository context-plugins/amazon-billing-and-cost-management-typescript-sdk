import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencyCnySchema, type CurrencyCny } from "./currency-cny.js";
import { productTypeSchema, type ProductType } from "./product-type.js";
import { savingsPlanRatePropertySchema, type SavingsPlanRateProperty } from "./savings-plan-rate-property.js";
import { serviceCodeSchema, type ServiceCode } from "./service-code.js";
import { unitSchema, type Unit } from "./unit.js";

export type SavingsPlanRate = {
  /** The rate. */
  rate?: string;
  /** The currency. */
  currency?: CurrencyCny;
  /** The unit. */
  unit?: Unit;
  /** The product type. */
  productType?: ProductType;
  /** The service. */
  serviceCode?: ServiceCode;
  /** The usage details of the line item in the billing report. */
  usageType?: string;
  /** The specific Amazon Web Services operation for the line item in the billing report. */
  operation?: string;
  /** The properties. */
  properties?: SavingsPlanRateProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanRateSchema: Schema<SavingsPlanRate> = s.object<SavingsPlanRate>(
  {
    rate: s.optional(s.string()),
    currency: s.optional(s.lazy(() => currencyCnySchema)),
    unit: s.optional(s.lazy(() => unitSchema)),
    productType: s.optional(s.lazy(() => productTypeSchema)),
    serviceCode: s.optional(s.lazy(() => serviceCodeSchema)),
    usageType: s.optional(s.string()),
    operation: s.optional(s.string()),
    properties: s.optional(s.array(s.lazy(() => savingsPlanRatePropertySchema))),
  },
  { additionalProperties: s.json() },
);
