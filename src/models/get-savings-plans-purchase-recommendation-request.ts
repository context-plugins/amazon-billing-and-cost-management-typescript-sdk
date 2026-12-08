import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountScopeRecommendationDetailDataSchema,
  type AccountScopeRecommendationDetailData,
} from "./account-scope-recommendation-detail-data.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  lookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequestSchema,
  type LookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequest,
} from "./lookback-period-in-days-get-savings-plans-purchase-recommendation-request.js";
import {
  paymentOptionGetSavingsPlansPurchaseRecommendationRequestSchema,
  type PaymentOptionGetSavingsPlansPurchaseRecommendationRequest,
} from "./payment-option-get-savings-plans-purchase-recommendation-request.js";
import {
  savingsPlansTypeAwsCostExplorerServiceRecommendationsApiSchema,
  type SavingsPlansTypeAwsCostExplorerServiceRecommendationsApi,
} from "./savings-plans-type-aws-cost-explorer-service-recommendations-api.js";
import {
  termInYearsGetSavingsPlansPurchaseRecommendationRequestSchema,
  type TermInYearsGetSavingsPlansPurchaseRecommendationRequest,
} from "./term-in-years-get-savings-plans-purchase-recommendation-request.js";

export type GetSavingsPlansPurchaseRecommendationRequest = {
  /** The Savings Plans recommendation type that's requested. */
  savingsPlansType: SavingsPlansTypeAwsCostExplorerServiceRecommendationsApi;
  /** The savings plan recommendation term that's used to generate these recommendations. */
  termInYears: TermInYearsGetSavingsPlansPurchaseRecommendationRequest;
  /** The payment option that's used to generate these recommendations. */
  paymentOption: PaymentOptionGetSavingsPlansPurchaseRecommendationRequest;
  /**
   * The account scope that you want your recommendations for. Amazon Web Services calculates
   * recommendations including the management account and member accounts if the value is set to
   * PAYER. If the value is LINKED, recommendations are calculated for individual member accounts
   * only.
   */
  accountScope?: AccountScopeRecommendationDetailData;
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /** The number of recommendations that you want returned in a single response object. */
  pageSize?: number;
  /** The lookback period that's used to generate the recommendation. */
  lookbackPeriodInDays: LookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequest;
  filter?: Expression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSavingsPlansPurchaseRecommendationRequestSchema: Schema<GetSavingsPlansPurchaseRecommendationRequest> =
  s.object<GetSavingsPlansPurchaseRecommendationRequest>(
    {
      savingsPlansType: savingsPlansTypeAwsCostExplorerServiceRecommendationsApiSchema,
      termInYears: termInYearsGetSavingsPlansPurchaseRecommendationRequestSchema,
      paymentOption: paymentOptionGetSavingsPlansPurchaseRecommendationRequestSchema,
      accountScope: s.optional(s.lazy(() => accountScopeRecommendationDetailDataSchema)),
      nextPageToken: s.optional(s.string()),
      pageSize: s.optional(s.int()),
      lookbackPeriodInDays: lookbackPeriodInDaysGetSavingsPlansPurchaseRecommendationRequestSchema,
      filter: s.optional(s.lazy(() => expressionSchema)),
      _keysMap: {
        savingsPlansType: "SavingsPlansType",
        termInYears: "TermInYears",
        paymentOption: "PaymentOption",
        accountScope: "AccountScope",
        nextPageToken: "NextPageToken",
        pageSize: "PageSize",
        lookbackPeriodInDays: "LookbackPeriodInDays",
        filter: "Filter",
      },
    },
    { additionalProperties: s.json() },
  );
