import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceScheduledReportApiSchema,
  type XAmzTargetAwsCostExplorerServiceScheduledReportApi,
} from "../models/xamz-target-aws-cost-explorer-service-scheduled-report-api.js";
import {
  xAmzTargetDeleteScheduledReportSchema,
  type XAmzTargetDeleteScheduledReport,
} from "../models/xamz-target-delete-scheduled-report.js";
import {
  xAmzTargetExecuteScheduledReportSchema,
  type XAmzTargetExecuteScheduledReport,
} from "../models/xamz-target-execute-scheduled-report.js";
import {
  xAmzTargetGetScheduledReportSchema,
  type XAmzTargetGetScheduledReport,
} from "../models/xamz-target-get-scheduled-report.js";
import {
  xAmzTargetListScheduledReportsSchema,
  type XAmzTargetListScheduledReports,
} from "../models/xamz-target-list-scheduled-reports.js";
import {
  xAmzTargetUpdateScheduledReportSchema,
  type XAmzTargetUpdateScheduledReport,
} from "../models/xamz-target-update-scheduled-report.js";
import type { Servers } from "../servers.js";

export class ScheduledReportApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Scheduled Report
   *
   * @remarks
   * Creates a new scheduled report for a dashboard. A scheduled report automatically generates and
   * delivers dashboard snapshots on a recurring schedule. Reports are delivered within 15 minutes
   * of the scheduled delivery time.
   *
   * @returns Success
   *
   * @throws {@link ScheduledReportApi.CreateScheduledReportError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createScheduledReport(
    request: ScheduledReportApi.CreateScheduledReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledReportApi.CreateScheduledReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#CreateScheduledReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceScheduledReportApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledReportApi.CreateScheduledReportError,
      },
      options,
    );
  }

  /**
   * Delete Scheduled Report
   *
   * @remarks
   * Deletes a specified scheduled report. This is an irreversible operation.
   *
   * @returns Success
   *
   * @throws {@link ScheduledReportApi.DeleteScheduledReportError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteScheduledReport(
    request: ScheduledReportApi.DeleteScheduledReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledReportApi.DeleteScheduledReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#DeleteScheduledReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteScheduledReportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledReportApi.DeleteScheduledReportError,
      },
      options,
    );
  }

  /**
   * Execute Scheduled Report
   *
   * @remarks
   * Triggers an immediate execution of a scheduled report, outside of its regular schedule. The
   * scheduled report must be in ENABLED state. Calling this operation on a DISABLED scheduled
   * report returns a ValidationException. If a clientToken is provided, the service uses it for
   * idempotency. Requests with the same client token will not trigger a new execution within the
   * same minute.
   *
   * @returns Success
   *
   * @throws {@link ScheduledReportApi.ExecuteScheduledReportError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  executeScheduledReport(
    request: ScheduledReportApi.ExecuteScheduledReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledReportApi.ExecuteScheduledReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#ExecuteScheduledReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetExecuteScheduledReportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledReportApi.ExecuteScheduledReportError,
      },
      options,
    );
  }

  /**
   * Get Scheduled Report
   *
   * @remarks
   * Retrieves the configuration and metadata of a specified scheduled report.
   *
   * @returns Success
   *
   * @throws {@link ScheduledReportApi.GetScheduledReportError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getScheduledReport(
    request: ScheduledReportApi.GetScheduledReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledReportApi.GetScheduledReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#GetScheduledReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetScheduledReportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledReportApi.GetScheduledReportError,
      },
      options,
    );
  }

  /**
   * List Scheduled Reports
   *
   * @remarks
   * Returns a list of scheduled reports in your account.
   *
   * @returns Success
   *
   * @throws {@link ScheduledReportApi.ListScheduledReportsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listScheduledReports(
    request: ScheduledReportApi.ListScheduledReportsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledReportApi.ListScheduledReportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#ListScheduledReports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListScheduledReportsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledReportApi.ListScheduledReportsError,
      },
      options,
    );
  }

  /**
   * Update Scheduled Report
   *
   * @remarks
   * Updates an existing scheduled report's properties, including its name, description, schedule
   * configuration, and widget settings. Only the parameters included in the request are updated;
   * all other properties remain unchanged.
   *
   * @returns Success
   *
   * @throws {@link ScheduledReportApi.UpdateScheduledReportError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateScheduledReport(
    request: ScheduledReportApi.UpdateScheduledReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ScheduledReportApi.UpdateScheduledReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceDashboardApi("/#UpdateScheduledReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateScheduledReportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ScheduledReportApi.UpdateScheduledReportError,
      },
      options,
    );
  }
}

export namespace ScheduledReportApi {
  export type CreateScheduledReportRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceScheduledReportApi;
  };

  export class CreateScheduledReportError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateScheduledReportError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteScheduledReportRequestParams = {
    xAmzTarget: XAmzTargetDeleteScheduledReport;
  };

  export class DeleteScheduledReportError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteScheduledReportError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ExecuteScheduledReportRequestParams = {
    xAmzTarget: XAmzTargetExecuteScheduledReport;
  };

  export class ExecuteScheduledReportError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteScheduledReportError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetScheduledReportRequestParams = {
    xAmzTarget: XAmzTargetGetScheduledReport;
  };

  export class GetScheduledReportError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetScheduledReportError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListScheduledReportsRequestParams = {
    xAmzTarget: XAmzTargetListScheduledReports;
  };

  export class ListScheduledReportsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListScheduledReportsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateScheduledReportRequestParams = {
    xAmzTarget: XAmzTargetUpdateScheduledReport;
  };

  export class UpdateScheduledReportError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateScheduledReportError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
