import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceWorkloadEstimateApiSchema,
  type XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi,
} from "../models/xamz-target-aws-cost-explorer-service-workload-estimate-api.js";
import {
  xAmzTargetDeleteWorkloadEstimateSchema,
  type XAmzTargetDeleteWorkloadEstimate,
} from "../models/xamz-target-delete-workload-estimate.js";
import {
  xAmzTargetGetWorkloadEstimateSchema,
  type XAmzTargetGetWorkloadEstimate,
} from "../models/xamz-target-get-workload-estimate.js";
import {
  xAmzTargetListWorkloadEstimatesSchema,
  type XAmzTargetListWorkloadEstimates,
} from "../models/xamz-target-list-workload-estimates.js";
import {
  xAmzTargetUpdateWorkloadEstimateSchema,
  type XAmzTargetUpdateWorkloadEstimate,
} from "../models/xamz-target-update-workload-estimate.js";
import type { Servers } from "../servers.js";

export class WorkloadEstimate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Workload Estimate
   *
   * @remarks
   * Creates a new workload estimate to model costs for a specific workload.
   *
   * @returns Success
   *
   * @throws {@link WorkloadEstimate.CreateWorkloadEstimateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createWorkloadEstimate(
    request: WorkloadEstimate.CreateWorkloadEstimateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadEstimate.CreateWorkloadEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#CreateWorkloadEstimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceWorkloadEstimateApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadEstimate.CreateWorkloadEstimateError,
      },
      options,
    );
  }

  /**
   * Delete Workload Estimate
   *
   * @remarks
   * Deletes an existing workload estimate.
   *
   * @returns Success
   *
   * @throws {@link WorkloadEstimate.DeleteWorkloadEstimateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteWorkloadEstimate(
    request: WorkloadEstimate.DeleteWorkloadEstimateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadEstimate.DeleteWorkloadEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#DeleteWorkloadEstimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteWorkloadEstimateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadEstimate.DeleteWorkloadEstimateError,
      },
      options,
    );
  }

  /**
   * Get Workload Estimate
   *
   * @remarks
   * Retrieves details of a specific workload estimate.
   *
   * @returns Success
   *
   * @throws {@link WorkloadEstimate.GetWorkloadEstimateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getWorkloadEstimate(
    request: WorkloadEstimate.GetWorkloadEstimateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadEstimate.GetWorkloadEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#GetWorkloadEstimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetWorkloadEstimateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadEstimate.GetWorkloadEstimateError,
      },
      options,
    );
  }

  /**
   * List Workload Estimates
   *
   * @remarks
   * Lists all workload estimates for the account.
   *
   * @returns Success
   *
   * @throws {@link WorkloadEstimate.ListWorkloadEstimatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listWorkloadEstimates(
    request: WorkloadEstimate.ListWorkloadEstimatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadEstimate.ListWorkloadEstimatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#ListWorkloadEstimates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListWorkloadEstimatesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadEstimate.ListWorkloadEstimatesError,
      },
      options,
    );
  }

  /**
   * Update Workload Estimate
   *
   * @remarks
   * Updates an existing workload estimate.
   *
   * @returns Success
   *
   * @throws {@link WorkloadEstimate.UpdateWorkloadEstimateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateWorkloadEstimate(
    request: WorkloadEstimate.UpdateWorkloadEstimateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadEstimate.UpdateWorkloadEstimateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#UpdateWorkloadEstimate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateWorkloadEstimateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadEstimate.UpdateWorkloadEstimateError,
      },
      options,
    );
  }
}

export namespace WorkloadEstimate {
  export type CreateWorkloadEstimateRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi;
  };

  export class CreateWorkloadEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error402", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWorkloadEstimateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteWorkloadEstimateRequestParams = {
    xAmzTarget: XAmzTargetDeleteWorkloadEstimate;
  };

  export class DeleteWorkloadEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWorkloadEstimateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetWorkloadEstimateRequestParams = {
    xAmzTarget: XAmzTargetGetWorkloadEstimate;
  };

  export class GetWorkloadEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetWorkloadEstimateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListWorkloadEstimatesRequestParams = {
    xAmzTarget: XAmzTargetListWorkloadEstimates;
  };

  export class ListWorkloadEstimatesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkloadEstimatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateWorkloadEstimateRequestParams = {
    xAmzTarget: XAmzTargetUpdateWorkloadEstimate;
  };

  export class UpdateWorkloadEstimateError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWorkloadEstimateError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
