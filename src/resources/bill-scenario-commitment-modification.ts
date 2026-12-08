import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApiSchema,
  type XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi,
} from "../models/xamz-target-aws-cost-explorer-service-bill-scenario-commitment-modification-api.js";
import {
  xAmzTargetBatchDeleteBillScenarioCommitmentModificationSchema,
  type XAmzTargetBatchDeleteBillScenarioCommitmentModification,
} from "../models/xamz-target-batch-delete-bill-scenario-commitment-modification.js";
import {
  xAmzTargetBatchUpdateBillScenarioCommitmentModificationSchema,
  type XAmzTargetBatchUpdateBillScenarioCommitmentModification,
} from "../models/xamz-target-batch-update-bill-scenario-commitment-modification.js";
import {
  xAmzTargetListBillScenarioCommitmentModificationsSchema,
  type XAmzTargetListBillScenarioCommitmentModifications,
} from "../models/xamz-target-list-bill-scenario-commitment-modifications.js";
import type { Servers } from "../servers.js";

export class BillScenarioCommitmentModification {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Create Bill Scenario Commitment Modification
   *
   * @remarks
   * Create Compute Savings Plans, EC2 Instance Savings Plans, or EC2 Reserved Instances commitments
   * that you want to model in a Bill Scenario. The BatchCreateBillScenarioCommitmentModification
   * operation doesn't have its own IAM permission. To authorize this operation for Amazon Web
   * Services principals, include the permission
   * bcm-pricing-calculator:CreateBillScenarioCommitmentModification in your policies.
   *
   * @returns Success
   *
   * @throws {@link
   * BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchCreateBillScenarioCommitmentModification(
    request: BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<
    undefined,
    BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#BatchCreateBillScenarioCommitmentModification",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory:
          BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationApiError,
      },
      options,
    );
  }

  /**
   * Batch Delete Bill Scenario Commitment Modification
   *
   * @remarks
   * Delete commitment that you have created in a Bill Scenario. You can only delete a commitment
   * that you had added and cannot model deletion (or removal) of a existing commitment. If you want
   * model deletion of an existing commitment, see the negate
   * BillScenarioCommitmentModificationAction of BatchCreateBillScenarioCommitmentModification
   * operation. The BatchDeleteBillScenarioCommitmentModification operation doesn't have its own IAM
   * permission. To authorize this operation for Amazon Web Services principals, include the
   * permission bcm-pricing-calculator:DeleteBillScenarioCommitmentModification in your policies.
   *
   * @returns Success
   *
   * @throws {@link
   * BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchDeleteBillScenarioCommitmentModification(
    request: BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<
    undefined,
    BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#BatchDeleteBillScenarioCommitmentModification",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchDeleteBillScenarioCommitmentModificationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory:
          BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationApiError,
      },
      options,
    );
  }

  /**
   * Batch Update Bill Scenario Commitment Modification
   *
   * @remarks
   * Update a newly added or existing commitment. You can update the commitment group based on a
   * commitment ID and a Bill scenario ID. The BatchUpdateBillScenarioCommitmentModification
   * operation doesn't have its own IAM permission. To authorize this operation for Amazon Web
   * Services principals, include the permission
   * bcm-pricing-calculator:UpdateBillScenarioCommitmentModification in your policies.
   *
   * @returns Success
   *
   * @throws {@link
   * BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationApiError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchUpdateBillScenarioCommitmentModification(
    request: BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<
    undefined,
    BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationApiError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#BatchUpdateBillScenarioCommitmentModification",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchUpdateBillScenarioCommitmentModificationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory:
          BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationApiError,
      },
      options,
    );
  }

  /**
   * List Bill Scenario Commitment Modifications
   *
   * @remarks
   * Lists the commitment modifications associated with a bill scenario.
   *
   * @returns Success
   *
   * @throws {@link BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillScenarioCommitmentModifications(
    request: BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#ListBillScenarioCommitmentModifications",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListBillScenarioCommitmentModificationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsError,
      },
      options,
    );
  }
}

export namespace BillScenarioCommitmentModification {
  export type BatchCreateBillScenarioCommitmentModificationRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi;
  };

  export class BatchCreateBillScenarioCommitmentModificationApiError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateBillScenarioCommitmentModificationApiError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BatchDeleteBillScenarioCommitmentModificationRequestParams = {
    xAmzTarget: XAmzTargetBatchDeleteBillScenarioCommitmentModification;
  };

  export class BatchDeleteBillScenarioCommitmentModificationApiError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteBillScenarioCommitmentModificationApiError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type BatchUpdateBillScenarioCommitmentModificationRequestParams = {
    xAmzTarget: XAmzTargetBatchUpdateBillScenarioCommitmentModification;
  };

  export class BatchUpdateBillScenarioCommitmentModificationApiError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateBillScenarioCommitmentModificationApiError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListBillScenarioCommitmentModificationsRequestParams = {
    xAmzTarget: XAmzTargetListBillScenarioCommitmentModifications;
  };

  export class ListBillScenarioCommitmentModificationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillScenarioCommitmentModificationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
