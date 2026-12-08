import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  parentSavingsPlanOfferingSchema,
  type ParentSavingsPlanOffering,
} from "./parent-savings-plan-offering.js";
import { productTypeSchema, type ProductType } from "./product-type.js";
import {
  savingsPlanOfferingRatePropertySchema,
  type SavingsPlanOfferingRateProperty,
} from "./savings-plan-offering-rate-property.js";
import { serviceCodeSchema, type ServiceCode } from "./service-code.js";
import { unitSchema, type Unit } from "./unit.js";

export type SavingsPlanOfferingRate = {
  savingsPlanOffering?: ParentSavingsPlanOffering;
  /** The Savings Plan rate. */
  rate?: string;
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
  properties?: SavingsPlanOfferingRateProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanOfferingRateSchema: Schema<SavingsPlanOfferingRate> =
  s.object<SavingsPlanOfferingRate>(
    {
      savingsPlanOffering: s.optional(s.lazy(() => parentSavingsPlanOfferingSchema)),
      rate: s.optional(s.string()),
      unit: s.optional(s.lazy(() => unitSchema)),
      productType: s.optional(s.lazy(() => productTypeSchema)),
      serviceCode: s.optional(s.lazy(() => serviceCodeSchema)),
      usageType: s.optional(s.string()),
      operation: s.optional(s.string()),
      properties: s.optional(s.array(s.lazy(() => savingsPlanOfferingRatePropertySchema))),
    },
    { additionalProperties: s.json() },
  );
