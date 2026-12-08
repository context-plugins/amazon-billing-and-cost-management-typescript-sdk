import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceBudgetsApiSchema,
  type XAmzTargetAwsCostExplorerServiceBudgetsApi,
} from "../models/xamz-target-aws-cost-explorer-service-budgets-api.js";
import {
  xAmzTargetDeleteBudgetSchema,
  type XAmzTargetDeleteBudget,
} from "../models/xamz-target-delete-budget.js";
import {
  xAmzTargetDescribeBudgetSchema,
  type XAmzTargetDescribeBudget,
} from "../models/xamz-target-describe-budget.js";
import {
  xAmzTargetDescribeBudgetsSchema,
  type XAmzTargetDescribeBudgets,
} from "../models/xamz-target-describe-budgets.js";
import {
  xAmzTargetUpdateBudgetSchema,
  type XAmzTargetUpdateBudget,
} from "../models/xamz-target-update-budget.js";
import type { Servers } from "../servers.js";

export class Budgets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Budget
   *
   * @remarks
   * Creates a budget and, if included, notifications and subscribers. Only one of BudgetLimit or
   * PlannedBudgetLimits can be present in the syntax at one time. Use the syntax that matches your
   * use case. The Request Syntax section shows the BudgetLimit syntax. For PlannedBudgetLimits, see
   * the Examples section. Similarly, only one set of filter and metric selections can be present in
   * the syntax at one time. Either FilterExpression and Metrics or CostFilters and CostTypes, not
   * both or a different combination. We recommend using FilterExpression and Metrics as they
   * provide more flexible and powerful filtering capabilities. The Request Syntax section shows the
   * FilterExpression/Metrics syntax.
   *
   * @returns Success
   *
   * @throws {@link Budgets.CreateBudgetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createBudget(
    request: Budgets.CreateBudgetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Budgets.CreateBudgetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#CreateBudget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceBudgetsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Budgets.CreateBudgetError,
      },
      options,
    );
  }

  /**
   * Delete Budget
   *
   * @remarks
   * Deletes a budget. You can delete your budget at any time. Deleting a budget also deletes the
   * notifications and subscribers that are associated with that budget.
   *
   * @returns Success
   *
   * @throws {@link Budgets.DeleteBudgetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteBudget(
    request: Budgets.DeleteBudgetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Budgets.DeleteBudgetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#DeleteBudget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteBudgetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Budgets.DeleteBudgetError,
      },
      options,
    );
  }

  /**
   * Describe Budget
   *
   * @remarks
   * Describes a budget. The Request Syntax section shows the BudgetLimit syntax. For
   * PlannedBudgetLimits, see the Examples section.
   *
   * @returns Success
   *
   * @throws {@link Budgets.DescribeBudgetError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeBudget(
    request: Budgets.DescribeBudgetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Budgets.DescribeBudgetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#DescribeBudget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeBudgetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Budgets.DescribeBudgetError,
      },
      options,
    );
  }

  /**
   * Describe Budgets
   *
   * @remarks
   * Lists the budgets that are associated with an account. The Request Syntax section shows the
   * BudgetLimit syntax. For PlannedBudgetLimits, see the Examples section.
   *
   * @returns Success
   *
   * @throws {@link Budgets.DescribeBudgetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeBudgets(
    request: Budgets.DescribeBudgetsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Budgets.DescribeBudgetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#DescribeBudgets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeBudgetsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Budgets.DescribeBudgetsError,
      },
      options,
    );
  }

  /**
   * Update Budget
   *
   * @remarks
   * Updates a budget. You can change every part of a budget except for the budgetName and the
   * calculatedSpend. When you modify a budget, the calculatedSpend drops to zero until Amazon Web
   * Services has new usage data to use for forecasting. Only one of BudgetLimit or
   * PlannedBudgetLimits can be present in the syntax at one time. Use the syntax that matches your
   * case. The Request Syntax section shows the BudgetLimit syntax. For PlannedBudgetLimits, see the
   * Examples section. Similarly, only one set of filter and metric selections can be present in the
   * syntax at one time. Either FilterExpression and Metrics or CostFilters and CostTypes, not both
   * or a different combination. We recommend using FilterExpression and Metrics as they provide
   * more flexible and powerful filtering capabilities. The Request Syntax section shows the
   * FilterExpression/Metrics syntax.
   *
   * @returns Success
   *
   * @throws {@link Budgets.UpdateBudgetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateBudget(
    request: Budgets.UpdateBudgetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Budgets.UpdateBudgetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#UpdateBudget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateBudgetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Budgets.UpdateBudgetError,
      },
      options,
    );
  }
}

export namespace Budgets {
  export type CreateBudgetRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBudgetsApi;
  };

  export class CreateBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error405", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBudgetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 405, kind: "error405", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type DeleteBudgetRequestParams = {
    xAmzTarget: XAmzTargetDeleteBudget;
  };

  export class DeleteBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBudgetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBudgetRequestParams = {
    xAmzTarget: XAmzTargetDescribeBudget;
  };

  export class DescribeBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBudgetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBudgetsRequestParams = {
    xAmzTarget: XAmzTargetDescribeBudgets;
  };

  export class DescribeBudgetsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBudgetsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBudgetRequestParams = {
    xAmzTarget: XAmzTargetUpdateBudget;
  };

  export class UpdateBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBudgetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }
}
