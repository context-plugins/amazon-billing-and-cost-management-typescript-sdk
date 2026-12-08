import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  billingconductorAccessDeniedExceptionSchema,
  type BillingconductorAccessDeniedException,
} from "../models/billingconductor-access-denied-exception.js";
import {
  billingconductorInternalServerExceptionSchema,
  type BillingconductorInternalServerException,
} from "../models/billingconductor-internal-server-exception.js";
import {
  billingconductorListTagsForResourceResponseSchema,
  type BillingconductorListTagsForResourceResponse,
} from "../models/billingconductor-list-tags-for-resource-response.js";
import {
  billingconductorResourceNotFoundExceptionSchema,
  type BillingconductorResourceNotFoundException,
} from "../models/billingconductor-resource-not-found-exception.js";
import {
  billingconductorThrottlingExceptionSchema,
  type BillingconductorThrottlingException,
} from "../models/billingconductor-throttling-exception.js";
import {
  billingconductorValidationExceptionSchema,
  type BillingconductorValidationException,
} from "../models/billingconductor-validation-exception.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import {
  xAmzTargetAwsCostExplorerServiceTagsApiSchema,
  type XAmzTargetAwsCostExplorerServiceTagsApi,
} from "../models/xamz-target-aws-cost-explorer-service-tags-api.js";
import {
  xAmzTargetListCostAllocationTagsSchema,
  type XAmzTargetListCostAllocationTags,
} from "../models/xamz-target-list-cost-allocation-tags.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import type { Servers } from "../servers.js";

export class Tags {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Tags
   *
   * @remarks
   * Queries for available tag keys and tag values for a specified period. You can search the tag
   * values for an arbitrary string.
   *
   * @returns Success
   *
   * @throws {@link Tags.GetTagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTags(
    request: Tags.GetTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.GetTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceTagsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tags.GetTagsError,
      },
      options,
    );
  }

  /**
   * List Cost Allocation Tags
   *
   * @remarks
   * Get a list of cost allocation tags. All inputs in the API are optional and serve as filters. By
   * default, all cost allocation tags are returned.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListCostAllocationTagsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCostAllocationTags(
    request: Tags.ListCostAllocationTagsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.ListCostAllocationTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCostAllocationTags"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListCostAllocationTagsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tags.ListCostAllocationTagsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Returns a list of resource tags associated with the resource specified by the Amazon Resource
   * Name (ARN).
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsForResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTagsForResource(
    request: Tags.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Tags.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Tags.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * A list the tags for a resource.
   *
   * @returns Success
   *
   * @throws {@link Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTagsForResourceAwsCostExplorerServiceTagsApi(
    request: Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BillingconductorListTagsForResourceResponse,
    Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: billingconductorListTagsForResourceResponseSchema },
        errorFactory: Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associates the specified tags to a resource with the specified resourceArn. If existing tags on
   * a resource are not specified in the request parameters, they are not changed.
   *
   * @returns Success
   *
   * @throws {@link Tags.TagResource2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  tagResource2(
    request: Tags.TagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.TagResource2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.TagResource2Error,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Deletes specified tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link Tags.UntagResource2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  untagResource2(
    request: Tags.UntagResource2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tags.UntagResource2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tags.UntagResource2Error,
      },
      options,
    );
  }
}

export namespace Tags {
  export type GetTagsRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceTagsApi;
  };

  export class GetTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListCostAllocationTagsRequestParams = {
    xAmzTarget: XAmzTargetListCostAllocationTags;
  };

  export class ListCostAllocationTagsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCostAllocationTagsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceAwsCostExplorerServiceTagsApiRequest = {
    /** The Amazon Resource Name (ARN) that identifies the resource to list the tags. */
    resourceArn: string;
  };

  export class ListTagsForResourceAwsCostExplorerServiceTagsApiError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceAwsCostExplorerServiceTagsApiError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type TagResource2Request = {
    /** The Amazon Resource Name (ARN) of the resource to which to add tags. */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResource2Error> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type UntagResource2Request = {
    /** The Amazon Resource Name (ARN) of the resource to which to delete tags. */
    resourceArn: string;
    /** The tags to delete from the resource as a list of key-value pairs. */
    tagKeys: string[];
  };

  export class UntagResource2Error extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResource2Error> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }
}
