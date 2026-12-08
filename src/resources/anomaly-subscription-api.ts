import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateAnomalySubscriptionSchema,
  type XAmzTargetCreateAnomalySubscription,
} from "../models/xamz-target-create-anomaly-subscription.js";
import {
  xAmzTargetDeleteAnomalySubscriptionSchema,
  type XAmzTargetDeleteAnomalySubscription,
} from "../models/xamz-target-delete-anomaly-subscription.js";
import {
  xAmzTargetGetAnomalySubscriptionsSchema,
  type XAmzTargetGetAnomalySubscriptions,
} from "../models/xamz-target-get-anomaly-subscriptions.js";
import {
  xAmzTargetUpdateAnomalySubscriptionSchema,
  type XAmzTargetUpdateAnomalySubscription,
} from "../models/xamz-target-update-anomaly-subscription.js";
import type { Servers } from "../servers.js";

export class AnomalySubscriptionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Anomaly Subscription
   *
   * @remarks
   * Adds an alert subscription to a cost anomaly detection monitor. You can use each subscription
   * to define subscribers with email or SNS notifications. Email subscribers can set an absolute or
   * percentage threshold and a time frequency for receiving notifications.
   *
   * @returns Success
   *
   * @throws {@link AnomalySubscriptionApi.CreateAnomalySubscription2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createAnomalySubscription2(
    request: AnomalySubscriptionApi.CreateAnomalySubscription2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalySubscriptionApi.CreateAnomalySubscription2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateAnomalySubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateAnomalySubscriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalySubscriptionApi.CreateAnomalySubscription2Error,
      },
      options,
    );
  }

  /**
   * Delete Anomaly Subscription
   *
   * @remarks
   * Deletes a cost anomaly subscription.
   *
   * @returns Success
   *
   * @throws {@link AnomalySubscriptionApi.DeleteAnomalySubscriptionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteAnomalySubscription(
    request: AnomalySubscriptionApi.DeleteAnomalySubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalySubscriptionApi.DeleteAnomalySubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAnomalySubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteAnomalySubscriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalySubscriptionApi.DeleteAnomalySubscriptionError,
      },
      options,
    );
  }

  /**
   * Get Anomaly Subscriptions
   *
   * @remarks
   * Retrieves the cost anomaly subscription objects for your account. You can filter using a list
   * of cost anomaly monitor Amazon Resource Names (ARNs).
   *
   * @returns Success
   *
   * @throws {@link AnomalySubscriptionApi.GetAnomalySubscriptionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getAnomalySubscriptions(
    request: AnomalySubscriptionApi.GetAnomalySubscriptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalySubscriptionApi.GetAnomalySubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAnomalySubscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetAnomalySubscriptionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalySubscriptionApi.GetAnomalySubscriptionsError,
      },
      options,
    );
  }

  /**
   * Update Anomaly Subscription
   *
   * @remarks
   * Updates an existing cost anomaly subscription. Specify the fields that you want to update.
   * Omitted fields are unchanged. The JSON below describes the generic construct for each type. See
   * Request Parameters for possible values as they apply to AnomalySubscription.
   *
   * @returns Success
   *
   * @throws {@link AnomalySubscriptionApi.UpdateAnomalySubscriptionError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateAnomalySubscription(
    request: AnomalySubscriptionApi.UpdateAnomalySubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalySubscriptionApi.UpdateAnomalySubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAnomalySubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateAnomalySubscriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalySubscriptionApi.UpdateAnomalySubscriptionError,
      },
      options,
    );
  }
}

export namespace AnomalySubscriptionApi {
  export type CreateAnomalySubscription2Request = {
    xAmzTarget: XAmzTargetCreateAnomalySubscription;
  };

  export class CreateAnomalySubscription2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnomalySubscription2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAnomalySubscriptionRequestParams = {
    xAmzTarget: XAmzTargetDeleteAnomalySubscription;
  };

  export class DeleteAnomalySubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnomalySubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetAnomalySubscriptionsRequestParams = {
    xAmzTarget: XAmzTargetGetAnomalySubscriptions;
  };

  export class GetAnomalySubscriptionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAnomalySubscriptionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAnomalySubscriptionRequestParams = {
    xAmzTarget: XAmzTargetUpdateAnomalySubscription;
  };

  export class UpdateAnomalySubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnomalySubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
