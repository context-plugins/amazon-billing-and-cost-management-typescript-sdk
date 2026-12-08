import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceContractApiSchema,
  type XAmzTargetAwsCostExplorerServiceContractApi,
} from "../models/xamz-target-aws-cost-explorer-service-contract-api.js";
import {
  xAmzTargetDisassociateContractSchema,
  type XAmzTargetDisassociateContract,
} from "../models/xamz-target-disassociate-contract.js";
import {
  xAmzTargetListContractsSchema,
  type XAmzTargetListContracts,
} from "../models/xamz-target-list-contracts.js";
import type { Servers } from "../servers.js";

export class Contract {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Contract
   *
   * @remarks
   * Private Pricing contracts let eligible payer accounts manage private pricing agreements with
   * Amazon Web Services. This operation associates a private pricing contract with the caller's
   * Amazon Web Services account. The caller must be a payer (management) account listed on the
   * contract. This operation is idempotent, so retrying a request that already succeeded is safe.
   *
   * @returns Success
   *
   * @throws {@link Contract.AssociateContractError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  associateContract(
    request: Contract.AssociateContractRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Contract.AssociateContractError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#AssociateContract"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceContractApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Contract.AssociateContractError,
      },
      options,
    );
  }

  /**
   * Disassociate Contract
   *
   * @remarks
   * Removes the association between a private pricing contract and your Amazon Web Services
   * account. The account must have been associated with the contract previously. This operation is
   * idempotent, so retrying is safe.
   *
   * @returns Success
   *
   * @throws {@link Contract.DisassociateContractError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disassociateContract(
    request: Contract.DisassociateContractRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Contract.DisassociateContractError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#DisassociateContract"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisassociateContractSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Contract.DisassociateContractError,
      },
      options,
    );
  }

  /**
   * List Contracts
   *
   * @remarks
   * Lists the private pricing contracts that your Amazon Web Services account is an eligible payer
   * account of. This operation is read-only and paginated.
   *
   * @returns Success
   *
   * @throws {@link Contract.ListContractsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listContracts(
    request: Contract.ListContractsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Contract.ListContractsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#ListContracts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListContractsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Contract.ListContractsError,
      },
      options,
    );
  }
}

export namespace Contract {
  export type AssociateContractRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceContractApi;
  };

  export class AssociateContractError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateContractError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateContractRequestParams = {
    xAmzTarget: XAmzTargetDisassociateContract;
  };

  export class DisassociateContractError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateContractError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListContractsRequestParams = {
    xAmzTarget: XAmzTargetListContracts;
  };

  export class ListContractsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContractsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
