import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceBudgetActionsApiSchema,
  type XAmzTargetAwsCostExplorerServiceBudgetActionsApi,
} from "../models/xamz-target-aws-cost-explorer-service-budget-actions-api.js";
import {
  xAmzTargetDeleteBudgetActionSchema,
  type XAmzTargetDeleteBudgetAction,
} from "../models/xamz-target-delete-budget-action.js";
import {
  xAmzTargetDescribeBudgetActionSchema,
  type XAmzTargetDescribeBudgetAction,
} from "../models/xamz-target-describe-budget-action.js";
import {
  xAmzTargetDescribeBudgetActionsForAccountSchema,
  type XAmzTargetDescribeBudgetActionsForAccount,
} from "../models/xamz-target-describe-budget-actions-for-account.js";
import {
  xAmzTargetDescribeBudgetActionsForBudgetSchema,
  type XAmzTargetDescribeBudgetActionsForBudget,
} from "../models/xamz-target-describe-budget-actions-for-budget.js";
import {
  xAmzTargetExecuteBudgetActionSchema,
  type XAmzTargetExecuteBudgetAction,
} from "../models/xamz-target-execute-budget-action.js";
import {
  xAmzTargetUpdateBudgetActionSchema,
  type XAmzTargetUpdateBudgetAction,
} from "../models/xamz-target-update-budget-action.js";
import type { Servers } from "../servers.js";

export class BudgetActions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Budget Action
   *
   * @remarks
   * Creates a budget action.
   *
   * @returns Success
   *
   * @throws {@link BudgetActions.CreateBudgetActionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createBudgetAction(
    request: BudgetActions.CreateBudgetActionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BudgetActions.CreateBudgetActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#CreateBudgetAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceBudgetActionsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BudgetActions.CreateBudgetActionError,
      },
      options,
    );
  }

  /**
   * Delete Budget Action
   *
   * @remarks
   * Deletes a budget action.
   *
   * @returns Success
   *
   * @throws {@link BudgetActions.DeleteBudgetActionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteBudgetAction(
    request: BudgetActions.DeleteBudgetActionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BudgetActions.DeleteBudgetActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#DeleteBudgetAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBudgetActionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BudgetActions.DeleteBudgetActionError,
      },
      options,
    );
  }

  /**
   * Describe Budget Action
   *
   * @remarks
   * Describes a budget action detail.
   *
   * @returns Success
   *
   * @throws {@link BudgetActions.DescribeBudgetActionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeBudgetAction(
    request: BudgetActions.DescribeBudgetActionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BudgetActions.DescribeBudgetActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#DescribeBudgetAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeBudgetActionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BudgetActions.DescribeBudgetActionError,
      },
      options,
    );
  }

  /**
   * Describe Budget Actions For Account
   *
   * @remarks
   * Describes all of the budget actions for an account.
   *
   * @returns Success
   *
   * @throws {@link BudgetActions.DescribeBudgetActionsForAccountError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeBudgetActionsForAccount(
    request: BudgetActions.DescribeBudgetActionsForAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BudgetActions.DescribeBudgetActionsForAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi(
          "/#DescribeBudgetActionsForAccount",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeBudgetActionsForAccountSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BudgetActions.DescribeBudgetActionsForAccountError,
      },
      options,
    );
  }

  /**
   * Describe Budget Actions For Budget
   *
   * @remarks
   * Describes all of the budget actions for a budget.
   *
   * @returns Success
   *
   * @throws {@link BudgetActions.DescribeBudgetActionsForBudgetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeBudgetActionsForBudget(
    request: BudgetActions.DescribeBudgetActionsForBudgetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BudgetActions.DescribeBudgetActionsForBudgetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi(
          "/#DescribeBudgetActionsForBudget",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeBudgetActionsForBudgetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BudgetActions.DescribeBudgetActionsForBudgetError,
      },
      options,
    );
  }

  /**
   * Execute Budget Action
   *
   * @remarks
   * Executes a budget action.
   *
   * @returns Success
   *
   * @throws {@link BudgetActions.ExecuteBudgetActionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  executeBudgetAction(
    request: BudgetActions.ExecuteBudgetActionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BudgetActions.ExecuteBudgetActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#ExecuteBudgetAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetExecuteBudgetActionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BudgetActions.ExecuteBudgetActionError,
      },
      options,
    );
  }

  /**
   * Update Budget Action
   *
   * @remarks
   * Updates a budget action.
   *
   * @returns Success
   *
   * @throws {@link BudgetActions.UpdateBudgetActionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateBudgetAction(
    request: BudgetActions.UpdateBudgetActionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, BudgetActions.UpdateBudgetActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#UpdateBudgetAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateBudgetActionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: BudgetActions.UpdateBudgetActionError,
      },
      options,
    );
  }
}

export namespace BudgetActions {
  export type CreateBudgetActionRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBudgetActionsApi;
  };

  export class CreateBudgetActionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error405", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBudgetActionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 405, kind: "error405", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBudgetActionRequestParams = {
    xAmzTarget: XAmzTargetDeleteBudgetAction;
  };

  export class DeleteBudgetActionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error423", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBudgetActionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 423, kind: "error423", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBudgetActionRequestParams = {
    xAmzTarget: XAmzTargetDescribeBudgetAction;
  };

  export class DescribeBudgetActionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBudgetActionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBudgetActionsForAccountRequestParams = {
    xAmzTarget: XAmzTargetDescribeBudgetActionsForAccount;
  };

  export class DescribeBudgetActionsForAccountError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBudgetActionsForAccountError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBudgetActionsForBudgetRequestParams = {
    xAmzTarget: XAmzTargetDescribeBudgetActionsForBudget;
  };

  export class DescribeBudgetActionsForBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBudgetActionsForBudgetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ExecuteBudgetActionRequestParams = {
    xAmzTarget: XAmzTargetExecuteBudgetAction;
  };

  export class ExecuteBudgetActionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error423", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteBudgetActionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 423, kind: "error423", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBudgetActionRequestParams = {
    xAmzTarget: XAmzTargetUpdateBudgetAction;
  };

  export class UpdateBudgetActionError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error423", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBudgetActionError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 423, kind: "error423", decode: { kind: "empty" } },
    ];
  }
}
