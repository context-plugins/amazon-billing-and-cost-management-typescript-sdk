<!-- Generated file — do not edit; regenerated with the SDK. -->

# Contract — operations

Accessor: `client.contract` · Source: `src/resources/contract.ts` · 3 operations · Request and error types: namespace `Contract`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateContract

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateContract(request: Contract.AssociateContractRequestParams, options?: RequestOptions): ApiPromise<undefined, Contract.AssociateContractError>`
- **Wire**: `POST /#AssociateContract`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Contract.AssociateContractError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contract.AssociateContractRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceContractApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceContractApi` | `xAmzTargetAwsCostExplorerServiceContractApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-contract-api.ts` |

### disassociateContract

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateContract(request: Contract.DisassociateContractRequestParams, options?: RequestOptions): ApiPromise<undefined, Contract.DisassociateContractError>`
- **Wire**: `POST /#DisassociateContract`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Contract.DisassociateContractError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contract.DisassociateContractRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateContract` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateContract` | `xAmzTargetDisassociateContractSchema` | `src/models/xamz-target-disassociate-contract.ts` |

### listContracts

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listContracts(request: Contract.ListContractsRequestParams, options?: RequestOptions): ApiPromise<undefined, Contract.ListContractsError>`
- **Wire**: `POST /#ListContracts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Contract.ListContractsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contract.ListContractsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContracts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContracts` | `xAmzTargetListContractsSchema` | `src/models/xamz-target-list-contracts.ts` |

