import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceBillingViewApiSchema,
  type XAmzTargetAwsCostExplorerServiceBillingViewApi,
} from "../models/xamz-target-aws-cost-explorer-service-billing-view-api.js";
import {
  xAmzTargetDeleteBillingViewSchema,
  type XAmzTargetDeleteBillingView,
} from "../models/xamz-target-delete-billing-view.js";
import {
  xAmzTargetGetBillingViewSchema,
  type XAmzTargetGetBillingView,
} from "../models/xamz-target-get-billing-view.js";
import {
  xAmzTargetListBillingViewsSchema,
  type XAmzTargetListBillingViews,
} from "../models/xamz-target-list-billing-views.js";
import {
  xAmzTargetUpdateBillingViewSchema,
  type XAmzTargetUpdateBillingView,
} from "../models/xamz-target-update-billing-view.js";
import type { Servers } from "../servers.js";

export class BillingView {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Billing View
   *
   * @remarks
   * Creates a billing view with the specified billing view attributes.
   *
   * @returns Success
   *
   * @throws {@link BillingView.CreateBillingViewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createBillingView(
    request: BillingView.CreateBillingViewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillingView.CreateBillingViewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#CreateBillingView"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceBillingViewApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillingView.CreateBillingViewError,
      },
      options,
    );
  }

  /**
   * Delete Billing View
   *
   * @remarks
   * Deletes the specified billing view.
   *
   * @returns Success
   *
   * @throws {@link BillingView.DeleteBillingViewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteBillingView(
    request: BillingView.DeleteBillingViewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillingView.DeleteBillingViewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#DeleteBillingView"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBillingViewSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillingView.DeleteBillingViewError,
      },
      options,
    );
  }

  /**
   * Get Billing View
   *
   * @remarks
   * Returns the metadata associated to the specified billing view ARN.
   *
   * @returns Success
   *
   * @throws {@link BillingView.GetBillingViewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getBillingView(
    request: BillingView.GetBillingViewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillingView.GetBillingViewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#GetBillingView"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBillingViewSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillingView.GetBillingViewError,
      },
      options,
    );
  }

  /**
   * List Billing Views
   *
   * @remarks
   * Lists the billing views available for a given time period. Every Amazon Web Services account
   * has a unique PRIMARY billing view that represents the billing data available by default.
   * Accounts that use Billing Conductor also have BILLING_GROUP billing views representing pro
   * forma costs associated with each created billing group.
   *
   * @returns Success
   *
   * @throws {@link BillingView.ListBillingViewsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillingViews(
    request: BillingView.ListBillingViewsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillingView.ListBillingViewsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#ListBillingViews"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListBillingViewsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillingView.ListBillingViewsError,
      },
      options,
    );
  }

  /**
   * Update Billing View
   *
   * @remarks
   * An API to update the attributes of the billing view.
   *
   * @returns Success
   *
   * @throws {@link BillingView.UpdateBillingViewError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateBillingView(
    request: BillingView.UpdateBillingViewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillingView.UpdateBillingViewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#UpdateBillingView"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateBillingViewSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillingView.UpdateBillingViewError,
      },
      options,
    );
  }
}

export namespace BillingView {
  export type CreateBillingViewRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillingViewApi;
  };

  export class CreateBillingViewError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBillingViewError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBillingViewRequestParams = {
    xAmzTarget: XAmzTargetDeleteBillingView;
  };

  export class DeleteBillingViewError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBillingViewError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetBillingViewRequestParams = {
    xAmzTarget: XAmzTargetGetBillingView;
  };

  export class GetBillingViewError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBillingViewError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListBillingViewsRequestParams = {
    xAmzTarget: XAmzTargetListBillingViews;
  };

  export class ListBillingViewsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillingViewsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBillingViewRequestParams = {
    xAmzTarget: XAmzTargetUpdateBillingView;
  };

  export class UpdateBillingViewError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBillingViewError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
