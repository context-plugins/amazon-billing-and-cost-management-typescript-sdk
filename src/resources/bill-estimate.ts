import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceBillEstimateApiSchema,
  type XAmzTargetAwsCostExplorerServiceBillEstimateApi,
} from "../models/xamz-target-aws-cost-explorer-service-bill-estimate-api.js";
import {
  xAmzTargetDeleteBillEstimateSchema,
  type XAmzTargetDeleteBillEstimate,
} from "../models/xamz-target-delete-bill-estimate.js";
import {
  xAmzTargetGetBillEstimateSchema,
  type XAmzTargetGetBillEstimate,
} from "../models/xamz-target-get-bill-estimate.js";
import {
  xAmzTargetListBillEstimatesSchema,
  type XAmzTargetListBillEstimates,
} from "../models/xamz-target-list-bill-estimates.js";
import {
  xAmzTargetUpdateBillEstimateSchema,
  type XAmzTargetUpdateBillEstimate,
} from "../models/xamz-target-update-bill-estimate.js";
import type { Servers } from "../servers.js";

export class BillEstimate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Bill Estimate
   *
   * @remarks
   * Create a Bill estimate from a Bill scenario. In the Bill scenario you can model usage addition,
   * usage changes, and usage removal. You can also model commitment addition and commitment
   * removal. After all changes in a Bill scenario is made satisfactorily, you can call this API
   * with a Bill scenario ID to generate the Bill estimate. Bill estimate calculates the pre-tax
   * cost for your consolidated billing family, incorporating all modeled usage and commitments
   * alongside existing usage and commitments from your most recent completed anniversary bill, with
   * any applicable discounts applied.
   *
   * @returns Success
   *
   * @throws {@link BillEstimate.CreateBillEstimateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createBillEstimate(
    request: BillEstimate.CreateBillEstimateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillEstimate.CreateBillEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#CreateBillEstimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceBillEstimateApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillEstimate.CreateBillEstimateError,
      },
      options,
    );
  }

  /**
   * Delete Bill Estimate
   *
   * @remarks
   * Deletes an existing bill estimate.
   *
   * @returns Success
   *
   * @throws {@link BillEstimate.DeleteBillEstimateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteBillEstimate(
    request: BillEstimate.DeleteBillEstimateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillEstimate.DeleteBillEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#DeleteBillEstimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBillEstimateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillEstimate.DeleteBillEstimateError,
      },
      options,
    );
  }

  /**
   * Get Bill Estimate
   *
   * @remarks
   * Retrieves details of a specific bill estimate.
   *
   * @returns Success
   *
   * @throws {@link BillEstimate.GetBillEstimateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getBillEstimate(
    request: BillEstimate.GetBillEstimateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillEstimate.GetBillEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#GetBillEstimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBillEstimateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillEstimate.GetBillEstimateError,
      },
      options,
    );
  }

  /**
   * List Bill Estimates
   *
   * @remarks
   * Lists all bill estimates for the account.
   *
   * @returns Success
   *
   * @throws {@link BillEstimate.ListBillEstimatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillEstimates(
    request: BillEstimate.ListBillEstimatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillEstimate.ListBillEstimatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#ListBillEstimates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListBillEstimatesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillEstimate.ListBillEstimatesError,
      },
      options,
    );
  }

  /**
   * Update Bill Estimate
   *
   * @remarks
   * Updates an existing bill estimate.
   *
   * @returns Success
   *
   * @throws {@link BillEstimate.UpdateBillEstimateError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateBillEstimate(
    request: BillEstimate.UpdateBillEstimateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillEstimate.UpdateBillEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#UpdateBillEstimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateBillEstimateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillEstimate.UpdateBillEstimateError,
      },
      options,
    );
  }
}

export namespace BillEstimate {
  export type CreateBillEstimateRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillEstimateApi;
  };

  export class CreateBillEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBillEstimateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBillEstimateRequestParams = {
    xAmzTarget: XAmzTargetDeleteBillEstimate;
  };

  export class DeleteBillEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBillEstimateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetBillEstimateRequestParams = {
    xAmzTarget: XAmzTargetGetBillEstimate;
  };

  export class GetBillEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBillEstimateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListBillEstimatesRequestParams = {
    xAmzTarget: XAmzTargetListBillEstimates;
  };

  export class ListBillEstimatesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillEstimatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBillEstimateRequestParams = {
    xAmzTarget: XAmzTargetUpdateBillEstimate;
  };

  export class UpdateBillEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBillEstimateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
