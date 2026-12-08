import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceCostCategoriesApiSchema,
  type XAmzTargetAwsCostExplorerServiceCostCategoriesApi,
} from "../models/xamz-target-aws-cost-explorer-service-cost-categories-api.js";
import {
  xAmzTargetCreateCostCategoryDefinitionSchema,
  type XAmzTargetCreateCostCategoryDefinition,
} from "../models/xamz-target-create-cost-category-definition.js";
import {
  xAmzTargetListCostCategoryDefinitionsSchema,
  type XAmzTargetListCostCategoryDefinitions,
} from "../models/xamz-target-list-cost-category-definitions.js";
import type { Servers } from "../servers.js";

export class CostCategories {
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
   * @throws {@link CostCategories.CreateCostCategoryDefinitionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createCostCategoryDefinition(
    request: CostCategories.CreateCostCategoryDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostCategories.CreateCostCategoryDefinitionError> {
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
        errorFactory: CostCategories.CreateCostCategoryDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Cost Categories
   *
   * @remarks
   * Retrieves an array of cost category names and values incurred cost. If some cost category names
   * and values are not associated with any cost, they will not be returned by this API.
   *
   * @returns Success
   *
   * @throws {@link CostCategories.GetCostCategoriesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCostCategories(
    request: CostCategories.GetCostCategoriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostCategories.GetCostCategoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCostCategories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceCostCategoriesApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostCategories.GetCostCategoriesError,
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
   * @throws {@link CostCategories.ListCostCategoryDefinitionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCostCategoryDefinitions(
    request: CostCategories.ListCostCategoryDefinitionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostCategories.ListCostCategoryDefinitionsError> {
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
        errorFactory: CostCategories.ListCostCategoryDefinitionsError,
      },
      options,
    );
  }
}

export namespace CostCategories {
  export type CreateCostCategoryDefinitionRequestParams = {
    xAmzTarget: XAmzTargetCreateCostCategoryDefinition;
  };

  export class CreateCostCategoryDefinitionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCostCategoryDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type GetCostCategoriesRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceCostCategoriesApi;
  };

  export class GetCostCategoriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCostCategoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListCostCategoryDefinitionsRequestParams = {
    xAmzTarget: XAmzTargetListCostCategoryDefinitions;
  };

  export class ListCostCategoryDefinitionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCostCategoryDefinitionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
