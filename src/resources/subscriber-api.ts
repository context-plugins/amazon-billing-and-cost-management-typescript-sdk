import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceSubscriberApiSchema,
  type XAmzTargetAwsCostExplorerServiceSubscriberApi,
} from "../models/xamz-target-aws-cost-explorer-service-subscriber-api.js";
import {
  xAmzTargetDeleteSubscriberSchema,
  type XAmzTargetDeleteSubscriber,
} from "../models/xamz-target-delete-subscriber.js";
import {
  xAmzTargetDescribeSubscribersForNotificationSchema,
  type XAmzTargetDescribeSubscribersForNotification,
} from "../models/xamz-target-describe-subscribers-for-notification.js";
import {
  xAmzTargetUpdateSubscriberSchema,
  type XAmzTargetUpdateSubscriber,
} from "../models/xamz-target-update-subscriber.js";
import type { Servers } from "../servers.js";

export class SubscriberApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Subscriber
   *
   * @remarks
   * Creates a subscriber. You must create the associated budget and notification before you create
   * the subscriber.
   *
   * @returns Success
   *
   * @throws {@link SubscriberApi.CreateSubscriberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createSubscriber(
    request: SubscriberApi.CreateSubscriberRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubscriberApi.CreateSubscriberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#CreateSubscriber"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceSubscriberApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubscriberApi.CreateSubscriberError,
      },
      options,
    );
  }

  /**
   * Delete Subscriber
   *
   * @remarks
   * Deletes a subscriber. Deleting the last subscriber to a notification also deletes the
   * notification.
   *
   * @returns Success
   *
   * @throws {@link SubscriberApi.DeleteSubscriberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteSubscriber(
    request: SubscriberApi.DeleteSubscriberRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubscriberApi.DeleteSubscriberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#DeleteSubscriber"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteSubscriberSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubscriberApi.DeleteSubscriberError,
      },
      options,
    );
  }

  /**
   * Describe Subscribers For Notification
   *
   * @remarks
   * Lists the subscribers that are associated with a notification.
   *
   * @returns Success
   *
   * @throws {@link SubscriberApi.DescribeSubscribersForNotificationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeSubscribersForNotification(
    request: SubscriberApi.DescribeSubscribersForNotificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubscriberApi.DescribeSubscribersForNotificationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi(
          "/#DescribeSubscribersForNotification",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeSubscribersForNotificationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubscriberApi.DescribeSubscribersForNotificationError,
      },
      options,
    );
  }

  /**
   * Update Subscriber
   *
   * @remarks
   * Updates a subscriber.
   *
   * @returns Success
   *
   * @throws {@link SubscriberApi.UpdateSubscriberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateSubscriber(
    request: SubscriberApi.UpdateSubscriberRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SubscriberApi.UpdateSubscriberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#UpdateSubscriber"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateSubscriberSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SubscriberApi.UpdateSubscriberError,
      },
      options,
    );
  }
}

export namespace SubscriberApi {
  export type CreateSubscriberRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceSubscriberApi;
  };

  export class CreateSubscriberError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error405", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSubscriberError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 405, kind: "error405", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSubscriberRequestParams = {
    xAmzTarget: XAmzTargetDeleteSubscriber;
  };

  export class DeleteSubscriberError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSubscriberError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSubscribersForNotificationRequestParams = {
    xAmzTarget: XAmzTargetDescribeSubscribersForNotification;
  };

  export class DescribeSubscribersForNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSubscribersForNotificationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSubscriberRequestParams = {
    xAmzTarget: XAmzTargetUpdateSubscriber;
  };

  export class UpdateSubscriberError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubscriberError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
