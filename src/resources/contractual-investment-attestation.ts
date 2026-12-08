import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApiSchema,
  type XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi,
} from "../models/xamz-target-aws-cost-explorer-service-contractual-investment-attestation-api.js";
import {
  xAmzTargetCreateContractualInvestmentAttestationSchema,
  type XAmzTargetCreateContractualInvestmentAttestation,
} from "../models/xamz-target-create-contractual-investment-attestation.js";
import {
  xAmzTargetListContractualInvestmentAttestationsSchema,
  type XAmzTargetListContractualInvestmentAttestations,
} from "../models/xamz-target-list-contractual-investment-attestations.js";
import type { Servers } from "../servers.js";

export class ContractualInvestmentAttestation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Contractual Investment Attestation
   *
   * @remarks
   * Cancels a contractual investment attestation. This operation is idempotent, so retrying is
   * safe. You can cancel an attestation only while it is still pending (its isCancellable value is
   * true).
   *
   * @returns Success
   *
   * @throws {@link ContractualInvestmentAttestation.CancelContractualInvestmentAttestationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  cancelContractualInvestmentAttestation(
    request: ContractualInvestmentAttestation.CancelContractualInvestmentAttestationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContractualInvestmentAttestation.CancelContractualInvestmentAttestationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#CancelContractualInvestmentAttestation",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContractualInvestmentAttestation.CancelContractualInvestmentAttestationError,
      },
      options,
    );
  }

  /**
   * Create Contractual Investment Attestation
   *
   * @remarks
   * Creates an attestation that claims an investment award for a completed milestone or outcome
   * within a private pricing contract. Supply a clientToken to make the request idempotent so a
   * safe retry does not create a duplicate attestation. This operation starts an asynchronous
   * review and returns an attestationId while the attestation is pending.
   *
   * @returns Success
   *
   * @throws {@link ContractualInvestmentAttestation.CreateContractualInvestmentAttestationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createContractualInvestmentAttestation(
    request: ContractualInvestmentAttestation.CreateContractualInvestmentAttestationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContractualInvestmentAttestation.CreateContractualInvestmentAttestationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#CreateContractualInvestmentAttestation",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateContractualInvestmentAttestationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContractualInvestmentAttestation.CreateContractualInvestmentAttestationError,
      },
      options,
    );
  }

  /**
   * List Contractual Investment Attestations
   *
   * @remarks
   * Lists the investment attestations submitted under a specific private pricing contract. Use this
   * operation to track attestation status, including the terminal statuses DISBURSED, REJECTED, and
   * CANCELLED. This operation is read-only and paginated.
   *
   * @returns Success
   *
   * @throws {@link ContractualInvestmentAttestation.ListContractualInvestmentAttestationsError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listContractualInvestmentAttestations(
    request: ContractualInvestmentAttestation.ListContractualInvestmentAttestationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContractualInvestmentAttestation.ListContractualInvestmentAttestationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#ListContractualInvestmentAttestations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListContractualInvestmentAttestationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContractualInvestmentAttestation.ListContractualInvestmentAttestationsError,
      },
      options,
    );
  }
}

export namespace ContractualInvestmentAttestation {
  export type CancelContractualInvestmentAttestationRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi;
  };

  export class CancelContractualInvestmentAttestationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelContractualInvestmentAttestationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateContractualInvestmentAttestationRequestParams = {
    xAmzTarget: XAmzTargetCreateContractualInvestmentAttestation;
  };

  export class CreateContractualInvestmentAttestationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContractualInvestmentAttestationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListContractualInvestmentAttestationsRequestParams = {
    xAmzTarget: XAmzTargetListContractualInvestmentAttestations;
  };

  export class ListContractualInvestmentAttestationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContractualInvestmentAttestationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
