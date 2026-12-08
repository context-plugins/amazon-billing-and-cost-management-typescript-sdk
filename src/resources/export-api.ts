import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceExportApiSchema,
  type XAmzTargetAwsCostExplorerServiceExportApi,
} from "../models/xamz-target-aws-cost-explorer-service-export-api.js";
import {
  xAmzTargetDeleteExportSchema,
  type XAmzTargetDeleteExport,
} from "../models/xamz-target-delete-export.js";
import { xAmzTargetGetExportSchema, type XAmzTargetGetExport } from "../models/xamz-target-get-export.js";
import {
  xAmzTargetListExportsSchema,
  type XAmzTargetListExports,
} from "../models/xamz-target-list-exports.js";
import {
  xAmzTargetUpdateExportSchema,
  type XAmzTargetUpdateExport,
} from "../models/xamz-target-update-export.js";
import type { Servers } from "../servers.js";

export class ExportApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Export
   *
   * @remarks
   * Creates a data export and specifies the data query, the delivery preference, and any optional
   * resource tags. A DataQuery consists of both a QueryStatement and TableConfigurations. The
   * QueryStatement is an SQL statement. Data Exports only supports a limited subset of the SQL
   * syntax. For more information on the SQL syntax that is supported, see Data query. To view the
   * available tables and columns, see the Data Exports table dictionary. The TableConfigurations is
   * a collection of specified TableProperties for the table being queried in the QueryStatement.
   * TableProperties are additional configurations you can provide to change the data and schema of
   * a table. Each table can have different TableProperties. However, tables are not required to
   * have any TableProperties. Each table property has a default value that it assumes if not
   * specified. For more information on table configurations, see Data query. To view the table
   * properties available for each table, see the Data Exports table dictionary or use the
   * ListTables API to get a response of all tables and their available properties.
   *
   * @returns Success
   *
   * @throws {@link ExportApi.CreateExportError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createExport(
    request: ExportApi.CreateExportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportApi.CreateExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceExportApi("/#CreateExport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceExportApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportApi.CreateExportError,
      },
      options,
    );
  }

  /**
   * Delete Export
   *
   * @remarks
   * Deletes an existing data export.
   *
   * @returns Success
   *
   * @throws {@link ExportApi.DeleteExportError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteExport(
    request: ExportApi.DeleteExportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportApi.DeleteExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceExportApi("/#DeleteExport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteExportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportApi.DeleteExportError,
      },
      options,
    );
  }

  /**
   * Get Export
   *
   * @remarks
   * Views the definition of an existing data export.
   *
   * @returns Success
   *
   * @throws {@link ExportApi.GetExportError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getExport(
    request: ExportApi.GetExportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportApi.GetExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceExportApi("/#GetExport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetExportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportApi.GetExportError,
      },
      options,
    );
  }

  /**
   * List Exports
   *
   * @remarks
   * Lists all data export definitions.
   *
   * @returns Success
   *
   * @throws {@link ExportApi.ListExportsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listExports(
    request: ExportApi.ListExportsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportApi.ListExportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceExportApi("/#ListExports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListExportsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportApi.ListExportsError,
      },
      options,
    );
  }

  /**
   * Update Export
   *
   * @remarks
   * Updates an existing data export by overwriting all export parameters. All export parameters
   * must be provided in the UpdateExport request.
   *
   * @returns Success
   *
   * @throws {@link ExportApi.UpdateExportError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateExport(
    request: ExportApi.UpdateExportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ExportApi.UpdateExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceExportApi("/#UpdateExport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateExportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ExportApi.UpdateExportError,
      },
      options,
    );
  }
}

export namespace ExportApi {
  export type CreateExportRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceExportApi;
  };

  export class CreateExportError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateExportError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteExportRequestParams = {
    xAmzTarget: XAmzTargetDeleteExport;
  };

  export class DeleteExportError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteExportError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetExportRequestParams = {
    xAmzTarget: XAmzTargetGetExport;
  };

  export class GetExportError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExportError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListExportsRequestParams = {
    xAmzTarget: XAmzTargetListExports;
  };

  export class ListExportsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExportsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateExportRequestParams = {
    xAmzTarget: XAmzTargetUpdateExport;
  };

  export class UpdateExportError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateExportError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
