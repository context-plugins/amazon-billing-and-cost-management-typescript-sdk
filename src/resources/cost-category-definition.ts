import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateCostCategoryDefinitionSchema,
  type XAmzTargetCreateCostCategoryDefinition,
} from "../models/xamz-target-create-cost-category-definition.js";
import {
  xAmzTargetDeleteCostCategoryDefinitionSchema,
  type XAmzTargetDeleteCostCategoryDefinition,
} from "../models/xamz-target-delete-cost-category-definition.js";
import {
  xAmzTargetDescribeCostCategoryDefinitionSchema,
  type XAmzTargetDescribeCostCategoryDefinition,
} from "../models/xamz-target-describe-cost-category-definition.js";
import {
  xAmzTargetListCostCategoryDefinitionsSchema,
  type XAmzTargetListCostCategoryDefinitions,
} from "../models/xamz-target-list-cost-category-definitions.js";
import {
  xAmzTargetUpdateCostCategoryDefinitionSchema,
  type XAmzTargetUpdateCostCategoryDefinition,
} from "../models/xamz-target-update-cost-category-definition.js";
import type { Servers } from "../servers.js";

export class CostCategoryDefinition {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Cost Category Definition
   *
   * @remarks
   * Creates a new cost category with the requested name and rules.
   *
   * @returns Success
   *
   * @throws {@link CostCategoryDefinition.CreateCostCategoryDefinition2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createCostCategoryDefinition2(
    request: CostCategoryDefinition.CreateCostCategoryDefinition2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostCategoryDefinition.CreateCostCategoryDefinition2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateCostCategoryDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateCostCategoryDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostCategoryDefinition.CreateCostCategoryDefinition2Error,
      },
      options,
    );
  }

  /**
   * Delete Cost Category Definition
   *
   * @remarks
   * Deletes a cost category. Expenses from this month going forward will no longer be categorized
   * with this cost category.
   *
   * @returns Success
   *
   * @throws {@link CostCategoryDefinition.DeleteCostCategoryDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteCostCategoryDefinition(
    request: CostCategoryDefinition.DeleteCostCategoryDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostCategoryDefinition.DeleteCostCategoryDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCostCategoryDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteCostCategoryDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostCategoryDefinition.DeleteCostCategoryDefinitionError,
      },
      options,
    );
  }

  /**
   * Describe Cost Category Definition
   *
   * @remarks
   * Returns the name, Amazon Resource Name (ARN), rules, definition, and effective dates of a cost
   * category that's defined in the account. You have the option to use EffectiveOn to return a cost
   * category that's active on a specific date. If there's no EffectiveOn specified, you see a Cost
   * Category that's effective on the current date. If cost category is still effective,
   * EffectiveEnd is omitted in the response.
   *
   * @returns Success
   *
   * @throws {@link CostCategoryDefinition.DescribeCostCategoryDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeCostCategoryDefinition(
    request: CostCategoryDefinition.DescribeCostCategoryDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostCategoryDefinition.DescribeCostCategoryDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeCostCategoryDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeCostCategoryDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostCategoryDefinition.DescribeCostCategoryDefinitionError,
      },
      options,
    );
  }

  /**
   * List Cost Category Definitions
   *
   * @remarks
   * Returns the name, Amazon Resource Name (ARN), NumberOfRules and effective dates of all cost
   * categories defined in the account. You have the option to use EffectiveOn and
   * SupportedResourceTypes to return a list of cost categories that were active on a specific date.
   * If there is no EffectiveOn specified, you’ll see cost categories that are effective on the
   * current date. If cost category is still effective, EffectiveEnd is omitted in the response.
   * ListCostCategoryDefinitions supports pagination. The request can have a MaxResults range up to
   * 100.
   *
   * @returns Success
   *
   * @throws {@link CostCategoryDefinition.ListCostCategoryDefinitions2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCostCategoryDefinitions2(
    request: CostCategoryDefinition.ListCostCategoryDefinitions2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostCategoryDefinition.ListCostCategoryDefinitions2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCostCategoryDefinitions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListCostCategoryDefinitionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostCategoryDefinition.ListCostCategoryDefinitions2Error,
      },
      options,
    );
  }

  /**
   * Update Cost Category Definition
   *
   * @remarks
   * Updates an existing cost category. Changes made to the cost category rules will be used to
   * categorize the current month’s expenses and future expenses. This won’t change categorization
   * for the previous months.
   *
   * @returns Success
   *
   * @throws {@link CostCategoryDefinition.UpdateCostCategoryDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateCostCategoryDefinition(
    request: CostCategoryDefinition.UpdateCostCategoryDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostCategoryDefinition.UpdateCostCategoryDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateCostCategoryDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateCostCategoryDefinitionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostCategoryDefinition.UpdateCostCategoryDefinitionError,
      },
      options,
    );
  }
}

export namespace CostCategoryDefinition {
  export type CreateCostCategoryDefinition2Request = {
    xAmzTarget: XAmzTargetCreateCostCategoryDefinition;
  };

  export class CreateCostCategoryDefinition2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCostCategoryDefinition2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCostCategoryDefinitionRequestParams = {
    xAmzTarget: XAmzTargetDeleteCostCategoryDefinition;
  };

  export class DeleteCostCategoryDefinitionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCostCategoryDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeCostCategoryDefinitionRequestParams = {
    xAmzTarget: XAmzTargetDescribeCostCategoryDefinition;
  };

  export class DescribeCostCategoryDefinitionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCostCategoryDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListCostCategoryDefinitions2Request = {
    xAmzTarget: XAmzTargetListCostCategoryDefinitions;
  };

  export class ListCostCategoryDefinitions2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCostCategoryDefinitions2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCostCategoryDefinitionRequestParams = {
    xAmzTarget: XAmzTargetUpdateCostCategoryDefinition;
  };

  export class UpdateCostCategoryDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCostCategoryDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }
}
