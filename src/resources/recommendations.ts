import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceRecommendationsApiSchema,
  type XAmzTargetAwsCostExplorerServiceRecommendationsApi,
} from "../models/xamz-target-aws-cost-explorer-service-recommendations-api.js";
import {
  xAmzTargetGetReservationPurchaseRecommendationSchema,
  type XAmzTargetGetReservationPurchaseRecommendation,
} from "../models/xamz-target-get-reservation-purchase-recommendation.js";
import {
  xAmzTargetGetRightsizingRecommendationSchema,
  type XAmzTargetGetRightsizingRecommendation,
} from "../models/xamz-target-get-rightsizing-recommendation.js";
import {
  xAmzTargetGetSavingsPlansPurchaseRecommendationSchema,
  type XAmzTargetGetSavingsPlansPurchaseRecommendation,
} from "../models/xamz-target-get-savings-plans-purchase-recommendation.js";
import {
  xAmzTargetListRecommendationsSchema,
  type XAmzTargetListRecommendations,
} from "../models/xamz-target-list-recommendations.js";
import type { Servers } from "../servers.js";

export class Recommendations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Recommendation
   *
   * @remarks
   * Returns both the current and recommended resource configuration and the estimated cost impact
   * for a recommendation. The recommendationId is only valid for up to a maximum of 24 hours as
   * recommendations are refreshed daily. To retrieve the recommendationId, use the
   * ListRecommendations API.
   *
   * @returns Success
   *
   * @throws {@link Recommendations.GetRecommendationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRecommendation(
    request: Recommendations.GetRecommendationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Recommendations.GetRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.septenary("/#GetRecommendation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceRecommendationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Recommendations.GetRecommendationError,
      },
      options,
    );
  }

  /**
   * Get Reservation Purchase Recommendation
   *
   * @remarks
   * Gets recommendations for reservation purchases. These recommendations might help you to reduce
   * your costs. Reservations provide a discounted hourly rate (up to 75%) compared to On-Demand
   * pricing. Amazon Web Services generates your recommendations by identifying your On-Demand usage
   * during a specific time period and collecting your usage into categories that are eligible for a
   * reservation. After Amazon Web Services has these categories, it simulates every combination of
   * reservations in each category of usage to identify the best number of each type of Reserved
   * Instance (RI) to purchase to maximize your estimated savings. For example, Amazon Web Services
   * automatically aggregates your Amazon EC2 Linux, shared tenancy, and c4 family usage in the US
   * West (Oregon) Region and recommends that you buy size-flexible regional reservations to apply
   * to the c4 family usage. Amazon Web Services recommends the smallest size instance in an
   * instance family. This makes it easier to purchase a size-flexible Reserved Instance (RI).
   * Amazon Web Services also shows the equal number of normalized units. This way, you can purchase
   * any instance size that you want. For this example, your RI recommendation is
   *
   * @returns Success
   *
   * @throws {@link Recommendations.GetReservationPurchaseRecommendationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getReservationPurchaseRecommendation(
    request: Recommendations.GetReservationPurchaseRecommendationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Recommendations.GetReservationPurchaseRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetReservationPurchaseRecommendation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetReservationPurchaseRecommendationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Recommendations.GetReservationPurchaseRecommendationError,
      },
      options,
    );
  }

  /**
   * Get Rightsizing Recommendation
   *
   * @remarks
   * Creates recommendations that help you save cost by identifying idle and underutilized Amazon
   * EC2 instances. Recommendations are generated to either downsize or terminate instances, along
   * with providing savings detail and metrics. For more information about calculation and function,
   * see Optimizing Your Cost with Rightsizing Recommendations in the Billing and Cost Management
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Recommendations.GetRightsizingRecommendationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getRightsizingRecommendation(
    request: Recommendations.GetRightsizingRecommendationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Recommendations.GetRightsizingRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRightsizingRecommendation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetRightsizingRecommendationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Recommendations.GetRightsizingRecommendationError,
      },
      options,
    );
  }

  /**
   * Get Savings Plans Purchase Recommendation
   *
   * @remarks
   * Retrieves the Savings Plans recommendations for your account. First use
   * StartSavingsPlansPurchaseRecommendationGeneration to generate a new set of recommendations, and
   * then use GetSavingsPlansPurchaseRecommendation to retrieve them.
   *
   * @returns Success
   *
   * @throws {@link Recommendations.GetSavingsPlansPurchaseRecommendationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getSavingsPlansPurchaseRecommendation(
    request: Recommendations.GetSavingsPlansPurchaseRecommendationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Recommendations.GetSavingsPlansPurchaseRecommendationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSavingsPlansPurchaseRecommendation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetSavingsPlansPurchaseRecommendationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Recommendations.GetSavingsPlansPurchaseRecommendationError,
      },
      options,
    );
  }

  /**
   * List Recommendations
   *
   * @remarks
   * Returns a list of recommendations.
   *
   * @returns Success
   *
   * @throws {@link Recommendations.ListRecommendationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listRecommendations(
    request: Recommendations.ListRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Recommendations.ListRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.septenary("/#ListRecommendations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRecommendationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Recommendations.ListRecommendationsError,
      },
      options,
    );
  }
}

export namespace Recommendations {
  export type GetRecommendationRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceRecommendationsApi;
  };

  export class GetRecommendationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecommendationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetReservationPurchaseRecommendationRequestParams = {
    xAmzTarget: XAmzTargetGetReservationPurchaseRecommendation;
  };

  export class GetReservationPurchaseRecommendationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetReservationPurchaseRecommendationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRightsizingRecommendationRequestParams = {
    xAmzTarget: XAmzTargetGetRightsizingRecommendation;
  };

  export class GetRightsizingRecommendationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetRightsizingRecommendationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSavingsPlansPurchaseRecommendationRequestParams = {
    xAmzTarget: XAmzTargetGetSavingsPlansPurchaseRecommendation;
  };

  export class GetSavingsPlansPurchaseRecommendationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSavingsPlansPurchaseRecommendationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetListRecommendations;
  };

  export class ListRecommendationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommendationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
