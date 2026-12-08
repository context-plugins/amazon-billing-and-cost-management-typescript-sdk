import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceNotificationsApiSchema,
  type XAmzTargetAwsCostExplorerServiceNotificationsApi,
} from "../models/xamz-target-aws-cost-explorer-service-notifications-api.js";
import {
  xAmzTargetDeleteNotificationSchema,
  type XAmzTargetDeleteNotification,
} from "../models/xamz-target-delete-notification.js";
import {
  xAmzTargetDescribeNotificationsForBudgetSchema,
  type XAmzTargetDescribeNotificationsForBudget,
} from "../models/xamz-target-describe-notifications-for-budget.js";
import {
  xAmzTargetUpdateNotificationSchema,
  type XAmzTargetUpdateNotification,
} from "../models/xamz-target-update-notification.js";
import type { Servers } from "../servers.js";

export class Notifications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Notification
   *
   * @remarks
   * Creates a notification. You must create the budget before you create the associated
   * notification.
   *
   * @returns Success
   *
   * @throws {@link Notifications.CreateNotificationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createNotification(
    request: Notifications.CreateNotificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Notifications.CreateNotificationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#CreateNotification"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceNotificationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Notifications.CreateNotificationError,
      },
      options,
    );
  }

  /**
   * Delete Notification
   *
   * @remarks
   * Deletes a notification. Deleting a notification also deletes the subscribers that are
   * associated with the notification.
   *
   * @returns Success
   *
   * @throws {@link Notifications.DeleteNotificationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteNotification(
    request: Notifications.DeleteNotificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Notifications.DeleteNotificationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#DeleteNotification"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteNotificationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Notifications.DeleteNotificationError,
      },
      options,
    );
  }

  /**
   * Describe Notifications For Budget
   *
   * @remarks
   * Lists the notifications that are associated with a budget.
   *
   * @returns Success
   *
   * @throws {@link Notifications.DescribeNotificationsForBudgetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeNotificationsForBudget(
    request: Notifications.DescribeNotificationsForBudgetRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Notifications.DescribeNotificationsForBudgetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi(
          "/#DescribeNotificationsForBudget",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeNotificationsForBudgetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Notifications.DescribeNotificationsForBudgetError,
      },
      options,
    );
  }

  /**
   * Update Notification
   *
   * @remarks
   * Updates a notification.
   *
   * @returns Success
   *
   * @throws {@link Notifications.UpdateNotificationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateNotification(
    request: Notifications.UpdateNotificationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Notifications.UpdateNotificationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi("/#UpdateNotification"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateNotificationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Notifications.UpdateNotificationError,
      },
      options,
    );
  }
}

export namespace Notifications {
  export type CreateNotificationRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceNotificationsApi;
  };

  export class CreateNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error405", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNotificationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 405, kind: "error405", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteNotificationRequestParams = {
    xAmzTarget: XAmzTargetDeleteNotification;
  };

  export class DeleteNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNotificationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeNotificationsForBudgetRequestParams = {
    xAmzTarget: XAmzTargetDescribeNotificationsForBudget;
  };

  export class DescribeNotificationsForBudgetError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeNotificationsForBudgetError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateNotificationRequestParams = {
    xAmzTarget: XAmzTargetUpdateNotification;
  };

  export class UpdateNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNotificationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
