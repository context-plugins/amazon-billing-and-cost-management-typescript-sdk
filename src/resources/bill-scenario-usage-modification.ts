import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApiSchema,
  type XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi,
} from "../models/xamz-target-aws-cost-explorer-service-bill-scenario-usage-modification-api.js";
import {
  xAmzTargetBatchDeleteBillScenarioUsageModificationSchema,
  type XAmzTargetBatchDeleteBillScenarioUsageModification,
} from "../models/xamz-target-batch-delete-bill-scenario-usage-modification.js";
import {
  xAmzTargetBatchUpdateBillScenarioUsageModificationSchema,
  type XAmzTargetBatchUpdateBillScenarioUsageModification,
} from "../models/xamz-target-batch-update-bill-scenario-usage-modification.js";
import {
  xAmzTargetListBillScenarioUsageModificationsSchema,
  type XAmzTargetListBillScenarioUsageModifications,
} from "../models/xamz-target-list-bill-scenario-usage-modifications.js";
import type { Servers } from "../servers.js";

export class BillScenarioUsageModification {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Create Bill Scenario Usage Modification
   *
   * @remarks
   * Create Amazon Web Services service usage that you want to model in a Bill Scenario. The
   * BatchCreateBillScenarioUsageModification operation doesn't have its own IAM permission. To
   * authorize this operation for Amazon Web Services principals, include the permission
   * bcm-pricing-calculator:CreateBillScenarioUsageModification in your policies.
   *
   * @returns Success
   *
   * @throws {@link BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchCreateBillScenarioUsageModification(
    request: BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#BatchCreateBillScenarioUsageModification",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationApiError,
      },
      options,
    );
  }

  /**
   * Batch Delete Bill Scenario Usage Modification
   *
   * @remarks
   * Delete usage that you have created in a Bill Scenario. You can only delete usage that you had
   * added and cannot model deletion (or removal) of a existing usage. If you want model removal of
   * an existing usage, see BatchUpdateBillScenarioUsageModification. The
   * BatchDeleteBillScenarioUsageModification operation doesn't have its own IAM permission. To
   * authorize this operation for Amazon Web Services principals, include the permission
   * bcm-pricing-calculator:DeleteBillScenarioUsageModification in your policies.
   *
   * @returns Success
   *
   * @throws {@link BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchDeleteBillScenarioUsageModification(
    request: BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#BatchDeleteBillScenarioUsageModification",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchDeleteBillScenarioUsageModificationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationApiError,
      },
      options,
    );
  }

  /**
   * Batch Update Bill Scenario Usage Modification
   *
   * @remarks
   * Update a newly added or existing usage lines. You can update the usage amounts, usage hour, and
   * usage group based on a usage ID and a Bill scenario ID. The
   * BatchUpdateBillScenarioUsageModification operation doesn't have its own IAM permission. To
   * authorize this operation for Amazon Web Services principals, include the permission
   * bcm-pricing-calculator:UpdateBillScenarioUsageModification in your policies.
   *
   * @returns Success
   *
   * @throws {@link BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationApiError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchUpdateBillScenarioUsageModification(
    request: BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#BatchUpdateBillScenarioUsageModification",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchUpdateBillScenarioUsageModificationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationApiError,
      },
      options,
    );
  }

  /**
   * List Bill Scenario Usage Modifications
   *
   * @remarks
   * Lists the usage modifications associated with a bill scenario.
   *
   * @returns Success
   *
   * @throws {@link BillScenarioUsageModification.ListBillScenarioUsageModificationsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillScenarioUsageModifications(
    request: BillScenarioUsageModification.ListBillScenarioUsageModificationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenarioUsageModification.ListBillScenarioUsageModificationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#ListBillScenarioUsageModifications",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListBillScenarioUsageModificationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenarioUsageModification.ListBillScenarioUsageModificationsError,
      },
      options,
    );
  }
}

export namespace BillScenarioUsageModification {
  export type BatchCreateBillScenarioUsageModificationRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi;
  };

  export class BatchCreateBillScenarioUsageModificationApiError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateBillScenarioUsageModificationApiError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BatchDeleteBillScenarioUsageModificationRequestParams = {
    xAmzTarget: XAmzTargetBatchDeleteBillScenarioUsageModification;
  };

  export class BatchDeleteBillScenarioUsageModificationApiError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteBillScenarioUsageModificationApiError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BatchUpdateBillScenarioUsageModificationRequestParams = {
    xAmzTarget: XAmzTargetBatchUpdateBillScenarioUsageModification;
  };

  export class BatchUpdateBillScenarioUsageModificationApiError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateBillScenarioUsageModificationApiError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListBillScenarioUsageModificationsRequestParams = {
    xAmzTarget: XAmzTargetListBillScenarioUsageModifications;
  };

  export class ListBillScenarioUsageModificationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillScenarioUsageModificationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
