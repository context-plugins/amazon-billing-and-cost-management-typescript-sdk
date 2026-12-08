import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceForecastingApiSchema,
  type XAmzTargetAwsCostExplorerServiceForecastingApi,
} from "../models/xamz-target-aws-cost-explorer-service-forecasting-api.js";
import {
  xAmzTargetGetUsageForecastSchema,
  type XAmzTargetGetUsageForecast,
} from "../models/xamz-target-get-usage-forecast.js";
import type { Servers } from "../servers.js";

export class Forecasting {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Cost Forecast
   *
   * @remarks
   * Retrieves a forecast for how much Amazon Web Services predicts that you will spend over the
   * forecast time period that you select, based on your past costs.
   *
   * @returns Success
   *
   * @throws {@link Forecasting.GetCostForecastError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCostForecast(
    request: Forecasting.GetCostForecastRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Forecasting.GetCostForecastError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCostForecast"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceForecastingApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Forecasting.GetCostForecastError,
      },
      options,
    );
  }

  /**
   * Get Usage Forecast
   *
   * @remarks
   * Retrieves a forecast for how much Amazon Web Services predicts that you will use over the
   * forecast time period that you select, based on your past usage.
   *
   * @returns Success
   *
   * @throws {@link Forecasting.GetUsageForecastError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getUsageForecast(
    request: Forecasting.GetUsageForecastRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Forecasting.GetUsageForecastError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetUsageForecast"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetUsageForecastSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Forecasting.GetUsageForecastError,
      },
      options,
    );
  }
}

export namespace Forecasting {
  export type GetCostForecastRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceForecastingApi;
  };

  export class GetCostForecastError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCostForecastError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetUsageForecastRequestParams = {
    xAmzTarget: XAmzTargetGetUsageForecast;
  };

  export class GetUsageForecastError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetUsageForecastError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
