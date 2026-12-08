import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceSourceViewApiSchema,
  type XAmzTargetAwsCostExplorerServiceSourceViewApi,
} from "../models/xamz-target-aws-cost-explorer-service-source-view-api.js";
import {
  xAmzTargetDisassociateSourceViewsSchema,
  type XAmzTargetDisassociateSourceViews,
} from "../models/xamz-target-disassociate-source-views.js";
import {
  xAmzTargetListSourceViewsForBillingViewSchema,
  type XAmzTargetListSourceViewsForBillingView,
} from "../models/xamz-target-list-source-views-for-billing-view.js";
import type { Servers } from "../servers.js";

export class SourceView {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Source Views
   *
   * @remarks
   * Associates one or more source billing views with an existing billing view. This allows creating
   * aggregate billing views that combine data from multiple sources.
   *
   * @returns Success
   *
   * @throws {@link SourceView.AssociateSourceViewsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  associateSourceViews(
    request: SourceView.AssociateSourceViewsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SourceView.AssociateSourceViewsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#AssociateSourceViews"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceSourceViewApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SourceView.AssociateSourceViewsError,
      },
      options,
    );
  }

  /**
   * Disassociate Source Views
   *
   * @remarks
   * Removes the association between one or more source billing views and an existing billing view.
   * This allows modifying the composition of aggregate billing views.
   *
   * @returns Success
   *
   * @throws {@link SourceView.DisassociateSourceViewsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disassociateSourceViews(
    request: SourceView.DisassociateSourceViewsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SourceView.DisassociateSourceViewsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#DisassociateSourceViews"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisassociateSourceViewsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SourceView.DisassociateSourceViewsError,
      },
      options,
    );
  }

  /**
   * List Source Views For Billing View
   *
   * @remarks
   * Lists the source views (managed Amazon Web Services billing views) associated with the billing
   * view.
   *
   * @returns Success
   *
   * @throws {@link SourceView.ListSourceViewsForBillingViewError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listSourceViewsForBillingView(
    request: SourceView.ListSourceViewsForBillingViewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SourceView.ListSourceViewsForBillingViewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#ListSourceViewsForBillingView",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListSourceViewsForBillingViewSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SourceView.ListSourceViewsForBillingViewError,
      },
      options,
    );
  }
}

export namespace SourceView {
  export type AssociateSourceViewsRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceSourceViewApi;
  };

  export class AssociateSourceViewsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateSourceViewsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateSourceViewsRequestParams = {
    xAmzTarget: XAmzTargetDisassociateSourceViews;
  };

  export class DisassociateSourceViewsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateSourceViewsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListSourceViewsForBillingViewRequestParams = {
    xAmzTarget: XAmzTargetListSourceViewsForBillingView;
  };

  export class ListSourceViewsForBillingViewError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSourceViewsForBillingViewError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
