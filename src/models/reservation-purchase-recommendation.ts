import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountScopeReservationPurchaseRecommendationSchema,
  type AccountScopeReservationPurchaseRecommendation,
} from "./account-scope-reservation-purchase-recommendation.js";
import {
  lookbackPeriodInDaysReservationPurchaseRecommendationSchema,
  type LookbackPeriodInDaysReservationPurchaseRecommendation,
} from "./lookback-period-in-days-reservation-purchase-recommendation.js";
import {
  paymentOptionReservationPurchaseRecommendationSchema,
  type PaymentOptionReservationPurchaseRecommendation,
} from "./payment-option-reservation-purchase-recommendation.js";
import {
  reservationPurchaseRecommendationDetailSchema,
  type ReservationPurchaseRecommendationDetail,
} from "./reservation-purchase-recommendation-detail.js";
import {
  reservationPurchaseRecommendationSummarySchema,
  type ReservationPurchaseRecommendationSummary,
} from "./reservation-purchase-recommendation-summary.js";
import { serviceSpecificationSchema, type ServiceSpecification } from "./service-specification.js";
import {
  termInYearsReservationPurchaseRecommendationSchema,
  type TermInYearsReservationPurchaseRecommendation,
} from "./term-in-years-reservation-purchase-recommendation.js";

export type ReservationPurchaseRecommendation = {
  /**
   * The account scope that Amazon Web Services recommends that you purchase this instance for. For
   * example, you can purchase this reservation for an entire organization in Amazon Web Services
   * Organizations.
   */
  accountScope?: AccountScopeReservationPurchaseRecommendation;
  /**
   * How many days of previous usage that Amazon Web Services considers when making this
   * recommendation.
   */
  lookbackPeriodInDays?: LookbackPeriodInDaysReservationPurchaseRecommendation;
  /** The term of the reservation that you want recommendations for, in years. */
  termInYears?: TermInYearsReservationPurchaseRecommendation;
  /** The payment option for the reservation (for example, AllUpfront or NoUpfront). */
  paymentOption?: PaymentOptionReservationPurchaseRecommendation;
  serviceSpecification?: ServiceSpecification;
  /** Details about the recommended purchases. */
  recommendationDetails?: ReservationPurchaseRecommendationDetail[];
  recommendationSummary?: ReservationPurchaseRecommendationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationPurchaseRecommendationSchema: Schema<ReservationPurchaseRecommendation> =
  s.object<ReservationPurchaseRecommendation>(
    {
      accountScope: s.optional(s.lazy(() => accountScopeReservationPurchaseRecommendationSchema)),
      lookbackPeriodInDays: s.optional(
        s.lazy(() => lookbackPeriodInDaysReservationPurchaseRecommendationSchema),
      ),
      termInYears: s.optional(s.lazy(() => termInYearsReservationPurchaseRecommendationSchema)),
      paymentOption: s.optional(s.lazy(() => paymentOptionReservationPurchaseRecommendationSchema)),
      serviceSpecification: s.optional(s.lazy(() => serviceSpecificationSchema)),
      recommendationDetails: s.optional(s.array(s.lazy(() => reservationPurchaseRecommendationDetailSchema))),
      recommendationSummary: s.optional(s.lazy(() => reservationPurchaseRecommendationSummarySchema)),
      _keysMap: {
        accountScope: "AccountScope",
        lookbackPeriodInDays: "LookbackPeriodInDays",
        termInYears: "TermInYears",
        paymentOption: "PaymentOption",
        serviceSpecification: "ServiceSpecification",
        recommendationDetails: "RecommendationDetails",
        recommendationSummary: "RecommendationSummary",
      },
    },
    { additionalProperties: s.json() },
  );
