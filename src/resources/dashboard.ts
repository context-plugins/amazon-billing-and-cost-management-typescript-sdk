import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceDashboardApiSchema,
  type XAmzTargetAwsCostExplorerServiceDashboardApi,
} from "../models/xamz-target-aws-cost-explorer-service-dashboard-api.js";
import {
  xAmzTargetDeleteDashboardSchema,
  type XAmzTargetDeleteDashboard,
} from "../models/xamz-target-delete-dashboard.js";
import {
  xAmzTargetGetDashboardSchema,
  type XAmzTargetGetDashboard,
} from "../models/xamz-target-get-dashboard.js";
import {
  xAmzTargetListDashboardsSchema,
  type XAmzTargetListDashboards,
} from "../models/xamz-target-list-dashboards.js";
import {
  xAmzTargetUpdateDashboardSchema,
  type XAmzTargetUpdateDashboard,
} from "../models/xamz-target-update-dashboard.js";
import type { Servers } from "../servers.js";

export class Dashboard {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Dashboard
   *
   * @remarks
   * Creates a new dashboard that can contain multiple widgets displaying cost and usage data. You
   * can add custom widgets or use predefined widgets, arranging them in your preferred layout.
   *
   * @returns Success
   *
   * @throws {@link Dashboard.CreateDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createDashboard(
    request: Dashboard.CreateDashboardRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.CreateDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#CreateDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceDashboardApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.CreateDashboardError,
      },
      options,
    );
  }

  /**
   * Delete Dashboard
   *
   * @remarks
   * Deletes a specified dashboard. This action cannot be undone.
   *
   * @returns Success
   *
   * @throws {@link Dashboard.DeleteDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteDashboard(
    request: Dashboard.DeleteDashboardRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.DeleteDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#DeleteDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDashboardSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.DeleteDashboardError,
      },
      options,
    );
  }

  /**
   * Get Dashboard
   *
   * @remarks
   * Retrieves the configuration and metadata of a specified dashboard, including its widgets and
   * layout settings.
   *
   * @returns Success
   *
   * @throws {@link Dashboard.GetDashboardError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDashboard(
    request: Dashboard.GetDashboardRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.GetDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#GetDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDashboardSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.GetDashboardError,
      },
      options,
    );
  }

  /**
   * List Dashboards
   *
   * @remarks
   * Returns a list of all dashboards in your account.
   *
   * @returns Success
   *
   * @throws {@link Dashboard.ListDashboardsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listDashboards(
    request: Dashboard.ListDashboardsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.ListDashboardsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#ListDashboards"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDashboardsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.ListDashboardsError,
      },
      options,
    );
  }

  /**
   * Update Dashboard
   *
   * @remarks
   * Updates an existing dashboard's properties, including its name, description, and widget
   * configurations.
   *
   * @returns Success
   *
   * @throws {@link Dashboard.UpdateDashboardError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateDashboard(
    request: Dashboard.UpdateDashboardRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Dashboard.UpdateDashboardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#UpdateDashboard"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDashboardSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Dashboard.UpdateDashboardError,
      },
      options,
    );
  }
}

export namespace Dashboard {
  export type CreateDashboardRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceDashboardApi;
  };

  export class CreateDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDashboardError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDashboardRequestParams = {
    xAmzTarget: XAmzTargetDeleteDashboard;
  };

  export class DeleteDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDashboardError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDashboardRequestParams = {
    xAmzTarget: XAmzTargetGetDashboard;
  };

  export class GetDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDashboardError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDashboardsRequestParams = {
    xAmzTarget: XAmzTargetListDashboards;
  };

  export class ListDashboardsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDashboardsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDashboardRequestParams = {
    xAmzTarget: XAmzTargetUpdateDashboard;
  };

  export class UpdateDashboardError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDashboardError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
