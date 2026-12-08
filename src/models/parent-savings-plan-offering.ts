import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencyCnySchema, type CurrencyCny } from "./currency-cny.js";
import {
  paymentOptionEnumAllUpfrontSchema,
  type PaymentOptionEnumAllUpfront,
} from "./payment-option-enum-all-upfront.js";
import { planTypeSchema, type PlanType } from "./plan-type.js";

export type ParentSavingsPlanOffering = {
  /** The ID of the offering. */
  offeringId?: string;
  /** The payment option. */
  paymentOption?: PaymentOptionEnumAllUpfront;
  /** The plan type. */
  planType?: PlanType;
  /** The duration, in seconds. */
  durationSeconds?: number;
  /** The currency. */
  currency?: CurrencyCny;
  /** The description. */
  planDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parentSavingsPlanOfferingSchema: Schema<ParentSavingsPlanOffering> =
  s.object<ParentSavingsPlanOffering>(
    {
      offeringId: s.optional(s.string()),
      paymentOption: s.optional(s.lazy(() => paymentOptionEnumAllUpfrontSchema)),
      planType: s.optional(s.lazy(() => planTypeSchema)),
      durationSeconds: s.optional(s.int()),
      currency: s.optional(s.lazy(() => currencyCnySchema)),
      planDescription: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
