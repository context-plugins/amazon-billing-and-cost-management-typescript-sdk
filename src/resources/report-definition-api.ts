import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceReportDefinitionApiSchema,
  type XAmzTargetAwsCostExplorerServiceReportDefinitionApi,
} from "../models/xamz-target-aws-cost-explorer-service-report-definition-api.js";
import {
  xAmzTargetDescribeReportDefinitionsSchema,
  type XAmzTargetDescribeReportDefinitions,
} from "../models/xamz-target-describe-report-definitions.js";
import {
  xAmzTargetModifyReportDefinitionSchema,
  type XAmzTargetModifyReportDefinition,
} from "../models/xamz-target-modify-report-definition.js";
import {
  xAmzTargetPutReportDefinitionSchema,
  type XAmzTargetPutReportDefinition,
} from "../models/xamz-target-put-report-definition.js";
import type { Servers } from "../servers.js";

export class ReportDefinitionApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Report Definition
   *
   * @remarks
   * Deletes the specified report. Any tags associated with the report are also deleted.
   *
   * @returns Success
   *
   * @throws {@link ReportDefinitionApi.DeleteReportDefinitionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteReportDefinition(
    request: ReportDefinitionApi.DeleteReportDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReportDefinitionApi.DeleteReportDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAwsCostExplorerServiceReportDefinitionApi("/#DeleteReportDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceReportDefinitionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReportDefinitionApi.DeleteReportDefinitionError,
      },
      options,
    );
  }

  /**
   * Describe Report Definitions
   *
   * @remarks
   * Lists the Amazon Web Services Cost and Usage Report available to this account.
   *
   * @returns Success
   *
   * @throws {@link ReportDefinitionApi.DescribeReportDefinitionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeReportDefinitions(
    request: ReportDefinitionApi.DescribeReportDefinitionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReportDefinitionApi.DescribeReportDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceReportDefinitionApi(
          "/#DescribeReportDefinitions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReportDefinitionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReportDefinitionApi.DescribeReportDefinitionsError,
      },
      options,
    );
  }

  /**
   * Modify Report Definition
   *
   * @remarks
   * Allows you to programmatically update your report preferences.
   *
   * @returns Success
   *
   * @throws {@link ReportDefinitionApi.ModifyReportDefinitionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  modifyReportDefinition(
    request: ReportDefinitionApi.ModifyReportDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReportDefinitionApi.ModifyReportDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAwsCostExplorerServiceReportDefinitionApi("/#ModifyReportDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyReportDefinitionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReportDefinitionApi.ModifyReportDefinitionError,
      },
      options,
    );
  }

  /**
   * Put Report Definition
   *
   * @remarks
   * Creates a new report using the description that you provide.
   *
   * @returns Success
   *
   * @throws {@link ReportDefinitionApi.PutReportDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  putReportDefinition(
    request: ReportDefinitionApi.PutReportDefinitionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ReportDefinitionApi.PutReportDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceReportDefinitionApi("/#PutReportDefinition"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutReportDefinitionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ReportDefinitionApi.PutReportDefinitionError,
      },
      options,
    );
  }
}

export namespace ReportDefinitionApi {
  export type DeleteReportDefinitionRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceReportDefinitionApi;
  };

  export class DeleteReportDefinitionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReportDefinitionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReportDefinitionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeReportDefinitions;
  };

  export class DescribeReportDefinitionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReportDefinitionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ModifyReportDefinitionRequestParams = {
    xAmzTarget: XAmzTargetModifyReportDefinition;
  };

  export class ModifyReportDefinitionError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyReportDefinitionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutReportDefinitionRequestParams = {
    xAmzTarget: XAmzTargetPutReportDefinition;
  };

  export class PutReportDefinitionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutReportDefinitionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
