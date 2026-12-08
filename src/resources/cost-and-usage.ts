import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceCostAndUsageApiSchema,
  type XAmzTargetAwsCostExplorerServiceCostAndUsageApi,
} from "../models/xamz-target-aws-cost-explorer-service-cost-and-usage-api.js";
import {
  xAmzTargetGetCostAndUsageWithResourcesSchema,
  type XAmzTargetGetCostAndUsageWithResources,
} from "../models/xamz-target-get-cost-and-usage-with-resources.js";
import {
  xAmzTargetGetDimensionValuesSchema,
  type XAmzTargetGetDimensionValues,
} from "../models/xamz-target-get-dimension-values.js";
import type { Servers } from "../servers.js";

export class CostAndUsage {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Cost And Usage
   *
   * @remarks
   * Retrieves cost and usage metrics for your account. You can specify which cost and usage-related
   * metric that you want the request to return. For example, you can specify BlendedCosts or
   * UsageQuantity. You can also filter and group your data by various dimensions, such as SERVICE
   * or AZ, in a specific time range. For a complete list of valid dimensions, see the
   * GetDimensionValues operation. Management account in an organization in Organizations have
   * access to all member accounts. For information about filter limitations, see Quotas and
   * restrictions in the Billing and Cost Management User Guide.
   *
   * @returns Success
   *
   * @throws {@link CostAndUsage.GetCostAndUsageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCostAndUsage(
    request: CostAndUsage.GetCostAndUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostAndUsage.GetCostAndUsageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCostAndUsage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceCostAndUsageApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostAndUsage.GetCostAndUsageError,
      },
      options,
    );
  }

  /**
   * Get Cost And Usage With Resources
   *
   * @remarks
   * Retrieves cost and usage metrics with resources for your account. You can specify which cost
   * and usage-related metric, such as BlendedCosts or UsageQuantity, that you want the request to
   * return. You can also filter and group your data by various dimensions, such as SERVICE or AZ,
   * in a specific time range. For a complete list of valid dimensions, see the GetDimensionValues
   * operation. Management account in an organization in Organizations have access to all member
   * accounts. Hourly granularity is only available for EC2-Instances (Elastic Compute Cloud)
   * resource-level data. All other resource-level data is available at daily granularity. This is
   * an opt-in only feature. You can enable this feature from the Cost Explorer Settings page. For
   * information about how to access the Settings page, see Controlling Access for Cost Explorer in
   * the Billing and Cost Management User Guide.
   *
   * @returns Success
   *
   * @throws {@link CostAndUsage.GetCostAndUsageWithResourcesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCostAndUsageWithResources(
    request: CostAndUsage.GetCostAndUsageWithResourcesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostAndUsage.GetCostAndUsageWithResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCostAndUsageWithResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCostAndUsageWithResourcesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostAndUsage.GetCostAndUsageWithResourcesError,
      },
      options,
    );
  }

  /**
   * Get Dimension Values
   *
   * @remarks
   * Retrieves all available filter values for a specified filter over a period of time. You can
   * search the dimension values for an arbitrary string.
   *
   * @returns Success
   *
   * @throws {@link CostAndUsage.GetDimensionValuesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getDimensionValues(
    request: CostAndUsage.GetDimensionValuesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CostAndUsage.GetDimensionValuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDimensionValues"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDimensionValuesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CostAndUsage.GetDimensionValuesError,
      },
      options,
    );
  }
}

export namespace CostAndUsage {
  export type GetCostAndUsageRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceCostAndUsageApi;
  };

  export class GetCostAndUsageError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCostAndUsageError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetCostAndUsageWithResourcesRequestParams = {
    xAmzTarget: XAmzTargetGetCostAndUsageWithResources;
  };

  export class GetCostAndUsageWithResourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCostAndUsageWithResourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetDimensionValuesRequestParams = {
    xAmzTarget: XAmzTargetGetDimensionValues;
  };

  export class GetDimensionValuesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDimensionValuesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
