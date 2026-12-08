import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceInvoiceUnitApiSchema,
  type XAmzTargetAwsCostExplorerServiceInvoiceUnitApi,
} from "../models/xamz-target-aws-cost-explorer-service-invoice-unit-api.js";
import {
  xAmzTargetDeleteInvoiceUnitSchema,
  type XAmzTargetDeleteInvoiceUnit,
} from "../models/xamz-target-delete-invoice-unit.js";
import {
  xAmzTargetGetInvoiceUnitSchema,
  type XAmzTargetGetInvoiceUnit,
} from "../models/xamz-target-get-invoice-unit.js";
import {
  xAmzTargetListInvoiceUnitsSchema,
  type XAmzTargetListInvoiceUnits,
} from "../models/xamz-target-list-invoice-units.js";
import {
  xAmzTargetUpdateInvoiceUnitSchema,
  type XAmzTargetUpdateInvoiceUnit,
} from "../models/xamz-target-update-invoice-unit.js";
import type { Servers } from "../servers.js";

export class InvoiceUnitApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Invoice Unit
   *
   * @remarks
   * This creates a new invoice unit with the provided definition.
   *
   * @returns Success
   *
   * @throws {@link InvoiceUnitApi.CreateInvoiceUnitError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createInvoiceUnit(
    request: InvoiceUnitApi.CreateInvoiceUnitRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InvoiceUnitApi.CreateInvoiceUnitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi("/#CreateInvoiceUnit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceInvoiceUnitApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InvoiceUnitApi.CreateInvoiceUnitError,
      },
      options,
    );
  }

  /**
   * Delete Invoice Unit
   *
   * @remarks
   * This deletes an invoice unit with the provided invoice unit ARN.
   *
   * @returns Success
   *
   * @throws {@link InvoiceUnitApi.DeleteInvoiceUnitError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteInvoiceUnit(
    request: InvoiceUnitApi.DeleteInvoiceUnitRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InvoiceUnitApi.DeleteInvoiceUnitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi("/#DeleteInvoiceUnit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteInvoiceUnitSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InvoiceUnitApi.DeleteInvoiceUnitError,
      },
      options,
    );
  }

  /**
   * Get Invoice Unit
   *
   * @remarks
   * This retrieves the invoice unit definition.
   *
   * @returns Success
   *
   * @throws {@link InvoiceUnitApi.GetInvoiceUnitError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getInvoiceUnit(
    request: InvoiceUnitApi.GetInvoiceUnitRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InvoiceUnitApi.GetInvoiceUnitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi("/#GetInvoiceUnit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInvoiceUnitSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InvoiceUnitApi.GetInvoiceUnitError,
      },
      options,
    );
  }

  /**
   * List Invoice Units
   *
   * @remarks
   * This fetches a list of all invoice unit definitions for a given account, as of the provided
   * AsOf date.
   *
   * @returns Success
   *
   * @throws {@link InvoiceUnitApi.ListInvoiceUnitsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listInvoiceUnits(
    request: InvoiceUnitApi.ListInvoiceUnitsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InvoiceUnitApi.ListInvoiceUnitsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi("/#ListInvoiceUnits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInvoiceUnitsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InvoiceUnitApi.ListInvoiceUnitsError,
      },
      options,
    );
  }

  /**
   * Update Invoice Unit
   *
   * @remarks
   * You can update the invoice unit configuration at any time, and Amazon Web Services will use the
   * latest configuration at the end of the month.
   *
   * @returns Success
   *
   * @throws {@link InvoiceUnitApi.UpdateInvoiceUnitError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateInvoiceUnit(
    request: InvoiceUnitApi.UpdateInvoiceUnitRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, InvoiceUnitApi.UpdateInvoiceUnitError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi("/#UpdateInvoiceUnit"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateInvoiceUnitSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: InvoiceUnitApi.UpdateInvoiceUnitError,
      },
      options,
    );
  }
}

export namespace InvoiceUnitApi {
  export type CreateInvoiceUnitRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceInvoiceUnitApi;
  };

  export class CreateInvoiceUnitError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInvoiceUnitError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteInvoiceUnitRequestParams = {
    xAmzTarget: XAmzTargetDeleteInvoiceUnit;
  };

  export class DeleteInvoiceUnitError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInvoiceUnitError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetInvoiceUnitRequestParams = {
    xAmzTarget: XAmzTargetGetInvoiceUnit;
  };

  export class GetInvoiceUnitError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInvoiceUnitError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInvoiceUnitsRequestParams = {
    xAmzTarget: XAmzTargetListInvoiceUnits;
  };

  export class ListInvoiceUnitsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInvoiceUnitsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateInvoiceUnitRequestParams = {
    xAmzTarget: XAmzTargetUpdateInvoiceUnit;
  };

  export class UpdateInvoiceUnitError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInvoiceUnitError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
