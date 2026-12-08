import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApiSchema,
  type XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi,
} from "../models/xamz-target-aws-cost-explorer-service-workload-estimate-usage-api.js";
import {
  xAmzTargetBatchDeleteWorkloadEstimateUsageSchema,
  type XAmzTargetBatchDeleteWorkloadEstimateUsage,
} from "../models/xamz-target-batch-delete-workload-estimate-usage.js";
import {
  xAmzTargetBatchUpdateWorkloadEstimateUsageSchema,
  type XAmzTargetBatchUpdateWorkloadEstimateUsage,
} from "../models/xamz-target-batch-update-workload-estimate-usage.js";
import {
  xAmzTargetListWorkloadEstimateUsageSchema,
  type XAmzTargetListWorkloadEstimateUsage,
} from "../models/xamz-target-list-workload-estimate-usage.js";
import type { Servers } from "../servers.js";

export class WorkloadEstimateUsage {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Create Workload Estimate Usage
   *
   * @remarks
   * Create Amazon Web Services service usage that you want to model in a Workload Estimate. The
   * BatchCreateWorkloadEstimateUsage operation doesn't have its own IAM permission. To authorize
   * this operation for Amazon Web Services principals, include the permission
   * bcm-pricing-calculator:CreateWorkloadEstimateUsage in your policies.
   *
   * @returns Success
   *
   * @throws {@link WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchCreateWorkloadEstimateUsage(
    request: WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#BatchCreateWorkloadEstimateUsage",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageApiError,
      },
      options,
    );
  }

  /**
   * Batch Delete Workload Estimate Usage
   *
   * @remarks
   * Delete usage that you have created in a Workload estimate. You can only delete usage that you
   * had added and cannot model deletion (or removal) of a existing usage. If you want model removal
   * of an existing usage, see BatchUpdateWorkloadEstimateUsage. The
   * BatchDeleteWorkloadEstimateUsage operation doesn't have its own IAM permission. To authorize
   * this operation for Amazon Web Services principals, include the permission
   * bcm-pricing-calculator:DeleteWorkloadEstimateUsage in your policies.
   *
   * @returns Success
   *
   * @throws {@link WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchDeleteWorkloadEstimateUsage(
    request: WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#BatchDeleteWorkloadEstimateUsage",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchDeleteWorkloadEstimateUsageSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageApiError,
      },
      options,
    );
  }

  /**
   * Batch Update Workload Estimate Usage
   *
   * @remarks
   * Update a newly added or existing usage lines. You can update the usage amounts and usage group
   * based on a usage ID and a Workload estimate ID. The BatchUpdateWorkloadEstimateUsage operation
   * doesn't have its own IAM permission. To authorize this operation for Amazon Web Services
   * principals, include the permission bcm-pricing-calculator:UpdateWorkloadEstimateUsage in your
   * policies.
   *
   * @returns Success
   *
   * @throws {@link WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchUpdateWorkloadEstimateUsage(
    request: WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#BatchUpdateWorkloadEstimateUsage",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchUpdateWorkloadEstimateUsageSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageApiError,
      },
      options,
    );
  }

  /**
   * List Workload Estimate Usage
   *
   * @remarks
   * Lists the usage associated with a workload estimate.
   *
   * @returns Success
   *
   * @throws {@link WorkloadEstimateUsage.ListWorkloadEstimateUsageError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listWorkloadEstimateUsage(
    request: WorkloadEstimateUsage.ListWorkloadEstimateUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WorkloadEstimateUsage.ListWorkloadEstimateUsageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#ListWorkloadEstimateUsage",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListWorkloadEstimateUsageSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WorkloadEstimateUsage.ListWorkloadEstimateUsageError,
      },
      options,
    );
  }
}

export namespace WorkloadEstimateUsage {
  export type BatchCreateWorkloadEstimateUsageRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi;
  };

  export class BatchCreateWorkloadEstimateUsageApiError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateWorkloadEstimateUsageApiError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BatchDeleteWorkloadEstimateUsageRequestParams = {
    xAmzTarget: XAmzTargetBatchDeleteWorkloadEstimateUsage;
  };

  export class BatchDeleteWorkloadEstimateUsageApiError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteWorkloadEstimateUsageApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BatchUpdateWorkloadEstimateUsageRequestParams = {
    xAmzTarget: XAmzTargetBatchUpdateWorkloadEstimateUsage;
  };

  export class BatchUpdateWorkloadEstimateUsageApiError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateWorkloadEstimateUsageApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListWorkloadEstimateUsageRequestParams = {
    xAmzTarget: XAmzTargetListWorkloadEstimateUsage;
  };

  export class ListWorkloadEstimateUsageError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWorkloadEstimateUsageError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
