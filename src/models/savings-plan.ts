import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencyCnySchema, type CurrencyCny } from "./currency-cny.js";
import {
  paymentOptionEnumAllUpfrontSchema,
  type PaymentOptionEnumAllUpfront,
} from "./payment-option-enum-all-upfront.js";
import {
  productTypeVariantKqplasSchema,
  type ProductTypeVariantKqplas,
} from "./product-type-variant-kqplas.js";
import { savingsPlanTypeSchema, type SavingsPlanType } from "./savings-plan-type.js";
import { stateSchema, type State } from "./state.js";

export type SavingsPlan = {
  /** The ID of the offering. */
  offeringId?: string;
  /** The ID of the Savings Plan. */
  savingsPlanId?: string;
  /** The Amazon Resource Name (ARN) of the Savings Plan. */
  savingsPlanArn?: string;
  /** The description. */
  description?: string;
  /** The start time. */
  start?: string;
  /** The end time. */
  end?: string;
  /** The current state. */
  state?: State;
  /** The Amazon Web Services Region. */
  region?: string;
  /** The EC2 instance family. */
  ec2InstanceFamily?: string;
  /** The plan type. */
  savingsPlanType?: SavingsPlanType;
  /** The payment option. */
  paymentOption?: PaymentOptionEnumAllUpfront;
  /** The product types. */
  productTypes?: ProductTypeVariantKqplas[];
  /** The currency. */
  currency?: CurrencyCny;
  /** The hourly commitment amount in the specified currency. */
  commitment?: string;
  /** The up-front payment amount. */
  upfrontPaymentAmount?: string;
  /** The recurring payment amount. */
  recurringPaymentAmount?: string;
  /** The duration of the term, in seconds. */
  termDurationInSeconds?: number;
  /** One or more tags. */
  tags?: Record<string, string>;
  /**
   * The time until when a return for the Savings Plan can be requested. If the Savings Plan is not
   * returnable, the field reflects the Savings Plans start time.
   */
  returnableUntil?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlanSchema: Schema<SavingsPlan> = s.object<SavingsPlan>(
  {
    offeringId: s.optional(s.string()),
    savingsPlanId: s.optional(s.string()),
    savingsPlanArn: s.optional(s.string()),
    description: s.optional(s.string()),
    start: s.optional(s.string()),
    end: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    region: s.optional(s.string()),
    ec2InstanceFamily: s.optional(s.string()),
    savingsPlanType: s.optional(s.lazy(() => savingsPlanTypeSchema)),
    paymentOption: s.optional(s.lazy(() => paymentOptionEnumAllUpfrontSchema)),
    productTypes: s.optional(s.array(s.lazy(() => productTypeVariantKqplasSchema))),
    currency: s.optional(s.lazy(() => currencyCnySchema)),
    commitment: s.optional(s.string()),
    upfrontPaymentAmount: s.optional(s.string()),
    recurringPaymentAmount: s.optional(s.string()),
    termDurationInSeconds: s.optional(s.int()),
    tags: s.optional(s.record(s.string(), s.string())),
    returnableUntil: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
