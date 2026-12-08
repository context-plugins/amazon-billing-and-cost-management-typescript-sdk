import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteAnomalyMonitorSchema,
  type XAmzTargetDeleteAnomalyMonitor,
} from "../models/xamz-target-delete-anomaly-monitor.js";
import {
  xAmzTargetGetAnomalyMonitorsSchema,
  type XAmzTargetGetAnomalyMonitors,
} from "../models/xamz-target-get-anomaly-monitors.js";
import {
  xAmzTargetUpdateAnomalyMonitorSchema,
  type XAmzTargetUpdateAnomalyMonitor,
} from "../models/xamz-target-update-anomaly-monitor.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AnomalyMonitorApi {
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
   * @throws {@link AnomalyMonitorApi.CreateAnomalyMonitor2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createAnomalyMonitor2(
    request: AnomalyMonitorApi.CreateAnomalyMonitor2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyMonitorApi.CreateAnomalyMonitor2Error> {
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
        errorFactory: AnomalyMonitorApi.CreateAnomalyMonitor2Error,
      },
      options,
    );
  }

  /**
   * Delete Anomaly Monitor
   *
   * @remarks
   * Deletes a cost anomaly monitor.
   *
   * @returns Success
   *
   * @throws {@link AnomalyMonitorApi.DeleteAnomalyMonitorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteAnomalyMonitor(
    request: AnomalyMonitorApi.DeleteAnomalyMonitorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyMonitorApi.DeleteAnomalyMonitorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteAnomalyMonitor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteAnomalyMonitorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalyMonitorApi.DeleteAnomalyMonitorError,
      },
      options,
    );
  }

  /**
   * Get Anomaly Monitors
   *
   * @remarks
   * Retrieves the cost anomaly monitor definitions for your account. You can filter using a list of
   * cost anomaly monitor Amazon Resource Names (ARNs).
   *
   * @returns Success
   *
   * @throws {@link AnomalyMonitorApi.GetAnomalyMonitorsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getAnomalyMonitors(
    request: AnomalyMonitorApi.GetAnomalyMonitorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyMonitorApi.GetAnomalyMonitorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetAnomalyMonitors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAnomalyMonitorsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalyMonitorApi.GetAnomalyMonitorsError,
      },
      options,
    );
  }

  /**
   * Update Anomaly Monitor
   *
   * @remarks
   * Updates an existing cost anomaly monitor. The changes made are applied going forward, and
   * doesn't change anomalies detected in the past.
   *
   * @returns Success
   *
   * @throws {@link AnomalyMonitorApi.UpdateAnomalyMonitorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateAnomalyMonitor(
    request: AnomalyMonitorApi.UpdateAnomalyMonitorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AnomalyMonitorApi.UpdateAnomalyMonitorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateAnomalyMonitor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateAnomalyMonitorSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AnomalyMonitorApi.UpdateAnomalyMonitorError,
      },
      options,
    );
  }
}

export namespace AnomalyMonitorApi {
  export type CreateAnomalyMonitor2Request = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateAnomalyMonitor2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAnomalyMonitor2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAnomalyMonitorRequestParams = {
    xAmzTarget: XAmzTargetDeleteAnomalyMonitor;
  };

  export class DeleteAnomalyMonitorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAnomalyMonitorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetAnomalyMonitorsRequestParams = {
    xAmzTarget: XAmzTargetGetAnomalyMonitors;
  };

  export class GetAnomalyMonitorsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetAnomalyMonitorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateAnomalyMonitorRequestParams = {
    xAmzTarget: XAmzTargetUpdateAnomalyMonitor;
  };

  export class UpdateAnomalyMonitorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAnomalyMonitorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
