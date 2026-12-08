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
  xAmzTargetGetAnomaliesSchema,
  type XAmzTargetGetAnomalies,
} from "../models/xamz-target-get-anomalies.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AnomalyDetection {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Anomaly Monitor
   *
   * @remarks
   * Creates a new cost anomaly detection monitor with the requested type and monitor specification.
   *
   * @returns Success
   *
   * @throws {@link AnomalyDetection.CreateAnomalyMonitorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createAnomalyMonitor(
    request: AnomalyDetection.CreateAnomalyMonitorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyDetection.CreateAnomalyMonitorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateAnomalyMonitor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalyDetection.CreateAnomalyMonitorError,
      },
      options,
    );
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
   * @throws {@link AnomalyDetection.CreateAnomalySubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createAnomalySubscription(
    request: AnomalyDetection.CreateAnomalySubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyDetection.CreateAnomalySubscriptionError> {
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
        errorFactory: AnomalyDetection.CreateAnomalySubscriptionError,
      },
      options,
    );
  }

  /**
   * Get Anomalies
   *
   * @remarks
   * Retrieves all of the cost anomalies detected on your account during the time period that's
   * specified by the DateInterval object. Anomalies are available for up to 90 days.
   *
   * @returns Success
   *
   * @throws {@link AnomalyDetection.GetAnomaliesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getAnomalies(
    request: AnomalyDetection.GetAnomaliesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyDetection.GetAnomaliesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAnomalies"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAnomaliesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalyDetection.GetAnomaliesError,
      },
      options,
    );
  }
}

export namespace AnomalyDetection {
  export type CreateAnomalyMonitorRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateAnomalyMonitorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnomalyMonitorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateAnomalySubscriptionRequestParams = {
    xAmzTarget: XAmzTargetCreateAnomalySubscription;
  };

  export class CreateAnomalySubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnomalySubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetAnomaliesRequestParams = {
    xAmzTarget: XAmzTargetGetAnomalies;
  };

  export class GetAnomaliesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAnomaliesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
