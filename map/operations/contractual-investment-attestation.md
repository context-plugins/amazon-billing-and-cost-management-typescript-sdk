<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContractualInvestmentAttestation — operations

Accessor: `client.contractualInvestmentAttestation` · Source: `src/resources/contractual-investment-attestation.ts` · 3 operations · Request and error types: namespace `ContractualInvestmentAttestation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelContractualInvestmentAttestation

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `cancelContractualInvestmentAttestation(request: ContractualInvestmentAttestation.CancelContractualInvestmentAttestationRequestParams, options?: RequestOptions): ApiPromise<undefined, ContractualInvestmentAttestation.CancelContractualInvestmentAttestationError>`
- **Wire**: `POST /#CancelContractualInvestmentAttestation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ContractualInvestmentAttestation.CancelContractualInvestmentAttestationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContractualInvestmentAttestation.CancelContractualInvestmentAttestationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi` | `xAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-contractual-investment-attestation-api.ts` |

### createContractualInvestmentAttestation

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createContractualInvestmentAttestation(request: ContractualInvestmentAttestation.CreateContractualInvestmentAttestationRequestParams, options?: RequestOptions): ApiPromise<undefined, ContractualInvestmentAttestation.CreateContractualInvestmentAttestationError>`
- **Wire**: `POST /#CreateContractualInvestmentAttestation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ContractualInvestmentAttestation.CreateContractualInvestmentAttestationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContractualInvestmentAttestation.CreateContractualInvestmentAttestationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateContractualInvestmentAttestation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateContractualInvestmentAttestation` | `xAmzTargetCreateContractualInvestmentAttestationSchema` | `src/models/xamz-target-create-contractual-investment-attestation.ts` |

### listContractualInvestmentAttestations

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listContractualInvestmentAttestations(request: ContractualInvestmentAttestation.ListContractualInvestmentAttestationsRequestParams, options?: RequestOptions): ApiPromise<undefined, ContractualInvestmentAttestation.ListContractualInvestmentAttestationsError>`
- **Wire**: `POST /#ListContractualInvestmentAttestations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ContractualInvestmentAttestation.ListContractualInvestmentAttestationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContractualInvestmentAttestation.ListContractualInvestmentAttestationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContractualInvestmentAttestations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContractualInvestmentAttestations` | `xAmzTargetListContractualInvestmentAttestationsSchema` | `src/models/xamz-target-list-contractual-investment-attestations.ts` |

