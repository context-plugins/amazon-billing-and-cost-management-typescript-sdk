import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApiSchema,
  type XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi,
} from "../models/xamz-target-aws-cost-explorer-service-procurement-portal-preference-api.js";
import {
  xAmzTargetDeleteProcurementPortalPreferenceSchema,
  type XAmzTargetDeleteProcurementPortalPreference,
} from "../models/xamz-target-delete-procurement-portal-preference.js";
import {
  xAmzTargetGetProcurementPortalPreferenceSchema,
  type XAmzTargetGetProcurementPortalPreference,
} from "../models/xamz-target-get-procurement-portal-preference.js";
import {
  xAmzTargetListProcurementPortalPreferencesSchema,
  type XAmzTargetListProcurementPortalPreferences,
} from "../models/xamz-target-list-procurement-portal-preferences.js";
import {
  xAmzTargetPutProcurementPortalPreferenceSchema,
  type XAmzTargetPutProcurementPortalPreference,
} from "../models/xamz-target-put-procurement-portal-preference.js";
import type { Servers } from "../servers.js";

export class ProcurementPortalPreferenceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Procurement Portal Preference
   *
   * @remarks
   * This feature API is subject to changing at any time. For more information, see the Amazon Web
   * Services Service Terms (Betas and Previews). Creates a procurement portal preference
   * configuration for e-invoice delivery and purchase order retrieval. This preference defines how
   * invoices are delivered to a procurement portal and how purchase orders are retrieved.
   *
   * @returns Success
   *
   * @throws {@link ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createProcurementPortalPreference(
    request: ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi(
          "/#CreateProcurementPortalPreference",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceError,
      },
      options,
    );
  }

  /**
   * Delete Procurement Portal Preference
   *
   * @remarks
   * This feature API is subject to changing at any time. For more information, see the Amazon Web
   * Services Service Terms (Betas and Previews). Deletes an existing procurement portal preference.
   * This action cannot be undone. Active e-invoice delivery and PO retrieval configurations will be
   * terminated.
   *
   * @returns Success
   *
   * @throws {@link ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteProcurementPortalPreference(
    request: ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi(
          "/#DeleteProcurementPortalPreference",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteProcurementPortalPreferenceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceError,
      },
      options,
    );
  }

  /**
   * Get Procurement Portal Preference
   *
   * @remarks
   * This feature API is subject to changing at any time. For more information, see the Amazon Web
   * Services Service Terms (Betas and Previews). Retrieves the details of a specific procurement
   * portal preference configuration.
   *
   * @returns Success
   *
   * @throws {@link ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getProcurementPortalPreference(
    request: ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi(
          "/#GetProcurementPortalPreference",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetProcurementPortalPreferenceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceError,
      },
      options,
    );
  }

  /**
   * List Procurement Portal Preferences
   *
   * @remarks
   * This feature API is subject to changing at any time. For more information, see the Amazon Web
   * Services Service Terms (Betas and Previews). Retrieves a list of procurement portal preferences
   * associated with the Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listProcurementPortalPreferences(
    request: ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi(
          "/#ListProcurementPortalPreferences",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListProcurementPortalPreferencesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesError,
      },
      options,
    );
  }

  /**
   * Put Procurement Portal Preference
   *
   * @remarks
   * This feature API is subject to changing at any time. For more information, see the Amazon Web
   * Services Service Terms (Betas and Previews). Updates an existing procurement portal preference
   * configuration. This operation can modify settings for e-invoice delivery and purchase order
   * retrieval.
   *
   * @returns Success
   *
   * @throws {@link ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  putProcurementPortalPreference(
    request: ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi(
          "/#PutProcurementPortalPreference",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetPutProcurementPortalPreferenceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceError,
      },
      options,
    );
  }
}

export namespace ProcurementPortalPreferenceApi {
  export type CreateProcurementPortalPreferenceRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi;
  };

  export class CreateProcurementPortalPreferenceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateProcurementPortalPreferenceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteProcurementPortalPreferenceRequestParams = {
    xAmzTarget: XAmzTargetDeleteProcurementPortalPreference;
  };

  export class DeleteProcurementPortalPreferenceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProcurementPortalPreferenceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetProcurementPortalPreferenceRequestParams = {
    xAmzTarget: XAmzTargetGetProcurementPortalPreference;
  };

  export class GetProcurementPortalPreferenceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProcurementPortalPreferenceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListProcurementPortalPreferencesRequestParams = {
    xAmzTarget: XAmzTargetListProcurementPortalPreferences;
  };

  export class ListProcurementPortalPreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProcurementPortalPreferencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutProcurementPortalPreferenceRequestParams = {
    xAmzTarget: XAmzTargetPutProcurementPortalPreference;
  };

  export class PutProcurementPortalPreferenceError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutProcurementPortalPreferenceError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
