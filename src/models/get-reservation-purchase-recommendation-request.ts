import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountScopeRecommendationDetailDataSchema,
  type AccountScopeRecommendationDetailData,
} from "./account-scope-recommendation-detail-data.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  lookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApiSchema,
  type LookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApi,
} from "./lookback-period-in-days-aws-cost-explorer-service-recommendations-api.js";
import {
  paymentOptionAwsCostExplorerServiceRecommendationsApiSchema,
  type PaymentOptionAwsCostExplorerServiceRecommendationsApi,
} from "./payment-option-aws-cost-explorer-service-recommendations-api.js";
import { serviceSpecificationSchema, type ServiceSpecification } from "./service-specification.js";
import {
  termInYearsAwsCostExplorerServiceRecommendationsApiSchema,
  type TermInYearsAwsCostExplorerServiceRecommendationsApi,
} from "./term-in-years-aws-cost-explorer-service-recommendations-api.js";

export type GetReservationPurchaseRecommendationRequest = {
  /** The account ID that's associated with the recommendation. */
  accountId?: string;
  /** The specific service that you want recommendations for. */
  service: string;
  filter?: Expression;
  /**
   * The account scope that you want your recommendations for. Amazon Web Services calculates
   * recommendations including the management account and member accounts if the value is set to
   * PAYER. If the value is LINKED, recommendations are calculated for individual member accounts
   * only.
   */
  accountScope?: AccountScopeRecommendationDetailData;
  /**
   * The number of previous days that you want Amazon Web Services to consider when it calculates
   * your recommendations.
   */
  lookbackPeriodInDays?: LookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApi;
  /** The reservation term that you want recommendations for. */
  termInYears?: TermInYearsAwsCostExplorerServiceRecommendationsApi;
  /** The reservation purchase option that you want recommendations for. */
  paymentOption?: PaymentOptionAwsCostExplorerServiceRecommendationsApi;
  serviceSpecification?: ServiceSpecification;
  /** The number of recommendations that you want returned in a single response object. */
  pageSize?: number;
  /** The pagination token that indicates the next set of results that you want to retrieve. */
  nextPageToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReservationPurchaseRecommendationRequestSchema: Schema<GetReservationPurchaseRecommendationRequest> =
  s.object<GetReservationPurchaseRecommendationRequest>(
    {
      accountId: s.optional(s.string()),
      service: s.string(),
      filter: s.optional(s.lazy(() => expressionSchema)),
      accountScope: s.optional(s.lazy(() => accountScopeRecommendationDetailDataSchema)),
      lookbackPeriodInDays: s.optional(
        s.lazy(() => lookbackPeriodInDaysAwsCostExplorerServiceRecommendationsApiSchema),
      ),
      termInYears: s.optional(s.lazy(() => termInYearsAwsCostExplorerServiceRecommendationsApiSchema)),
      paymentOption: s.optional(s.lazy(() => paymentOptionAwsCostExplorerServiceRecommendationsApiSchema)),
      serviceSpecification: s.optional(s.lazy(() => serviceSpecificationSchema)),
      pageSize: s.optional(s.int()),
      nextPageToken: s.optional(s.string()),
      _keysMap: {
        accountId: "AccountId",
        service: "Service",
        filter: "Filter",
        accountScope: "AccountScope",
        lookbackPeriodInDays: "LookbackPeriodInDays",
        termInYears: "TermInYears",
        paymentOption: "PaymentOption",
        serviceSpecification: "ServiceSpecification",
        pageSize: "PageSize",
        nextPageToken: "NextPageToken",
      },
    },
    { additionalProperties: s.json() },
  );
