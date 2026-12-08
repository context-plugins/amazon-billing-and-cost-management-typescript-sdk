import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceBillScenarioApiSchema,
  type XAmzTargetAwsCostExplorerServiceBillScenarioApi,
} from "../models/xamz-target-aws-cost-explorer-service-bill-scenario-api.js";
import {
  xAmzTargetDeleteBillScenarioSchema,
  type XAmzTargetDeleteBillScenario,
} from "../models/xamz-target-delete-bill-scenario.js";
import {
  xAmzTargetGetBillScenarioSchema,
  type XAmzTargetGetBillScenario,
} from "../models/xamz-target-get-bill-scenario.js";
import {
  xAmzTargetListBillScenariosSchema,
  type XAmzTargetListBillScenarios,
} from "../models/xamz-target-list-bill-scenarios.js";
import {
  xAmzTargetUpdateBillScenarioSchema,
  type XAmzTargetUpdateBillScenario,
} from "../models/xamz-target-update-bill-scenario.js";
import type { Servers } from "../servers.js";

export class BillScenario {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Bill Scenario
   *
   * @remarks
   * Creates a new bill scenario to model potential changes to Amazon Web Services usage and costs.
   *
   * @returns Success
   *
   * @throws {@link BillScenario.CreateBillScenarioError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createBillScenario(
    request: BillScenario.CreateBillScenarioRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenario.CreateBillScenarioError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#CreateBillScenario"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceBillScenarioApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenario.CreateBillScenarioError,
      },
      options,
    );
  }

  /**
   * Delete Bill Scenario
   *
   * @remarks
   * Deletes an existing bill scenario.
   *
   * @returns Success
   *
   * @throws {@link BillScenario.DeleteBillScenarioError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteBillScenario(
    request: BillScenario.DeleteBillScenarioRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenario.DeleteBillScenarioError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#DeleteBillScenario"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBillScenarioSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenario.DeleteBillScenarioError,
      },
      options,
    );
  }

  /**
   * Get Bill Scenario
   *
   * @remarks
   * Retrieves details of a specific bill scenario.
   *
   * @returns Success
   *
   * @throws {@link BillScenario.GetBillScenarioError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getBillScenario(
    request: BillScenario.GetBillScenarioRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenario.GetBillScenarioError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#GetBillScenario"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBillScenarioSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenario.GetBillScenarioError,
      },
      options,
    );
  }

  /**
   * List Bill Scenarios
   *
   * @remarks
   * Lists all bill scenarios for the account.
   *
   * @returns Success
   *
   * @throws {@link BillScenario.ListBillScenariosError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillScenarios(
    request: BillScenario.ListBillScenariosRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenario.ListBillScenariosError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#ListBillScenarios"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListBillScenariosSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenario.ListBillScenariosError,
      },
      options,
    );
  }

  /**
   * Update Bill Scenario
   *
   * @remarks
   * Updates an existing bill scenario.
   *
   * @returns Success
   *
   * @throws {@link BillScenario.UpdateBillScenarioError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateBillScenario(
    request: BillScenario.UpdateBillScenarioRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BillScenario.UpdateBillScenarioError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi("/#UpdateBillScenario"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateBillScenarioSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BillScenario.UpdateBillScenarioError,
      },
      options,
    );
  }
}

export namespace BillScenario {
  export type CreateBillScenarioRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillScenarioApi;
  };

  export class CreateBillScenarioError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error402", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBillScenarioError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBillScenarioRequestParams = {
    xAmzTarget: XAmzTargetDeleteBillScenario;
  };

  export class DeleteBillScenarioError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBillScenarioError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetBillScenarioRequestParams = {
    xAmzTarget: XAmzTargetGetBillScenario;
  };

  export class GetBillScenarioError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBillScenarioError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListBillScenariosRequestParams = {
    xAmzTarget: XAmzTargetListBillScenarios;
  };

  export class ListBillScenariosError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillScenariosError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBillScenarioRequestParams = {
    xAmzTarget: XAmzTargetUpdateBillScenario;
  };

  export class UpdateBillScenarioError extends ApiError {
    declare readonly payload:
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBillScenarioError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
