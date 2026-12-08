<!-- Generated file — do not edit; regenerated with the SDK. -->

# BillScenarioCommitmentModification — operations

Accessor: `client.billScenarioCommitmentModification` · Source: `src/resources/bill-scenario-commitment-modification.ts` · 4 operations · Request and error types: namespace `BillScenarioCommitmentModification`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchCreateBillScenarioCommitmentModification

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchCreateBillScenarioCommitmentModification(request: BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationApiError>`
- **Wire**: `POST /#BatchCreateBillScenarioCommitmentModification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi` | `xAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-bill-scenario-commitment-modification-api.ts` |

### batchDeleteBillScenarioCommitmentModification

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchDeleteBillScenarioCommitmentModification(request: BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationApiError>`
- **Wire**: `POST /#BatchDeleteBillScenarioCommitmentModification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDeleteBillScenarioCommitmentModification` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDeleteBillScenarioCommitmentModification` | `xAmzTargetBatchDeleteBillScenarioCommitmentModificationSchema` | `src/models/xamz-target-batch-delete-bill-scenario-commitment-modification.ts` |

### batchUpdateBillScenarioCommitmentModification

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchUpdateBillScenarioCommitmentModification(request: BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationApiError>`
- **Wire**: `POST /#BatchUpdateBillScenarioCommitmentModification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchUpdateBillScenarioCommitmentModification` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchUpdateBillScenarioCommitmentModification` | `xAmzTargetBatchUpdateBillScenarioCommitmentModificationSchema` | `src/models/xamz-target-batch-update-bill-scenario-commitment-modification.ts` |

### listBillScenarioCommitmentModifications

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillScenarioCommitmentModifications(request: BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsError>`
- **Wire**: `POST /#ListBillScenarioCommitmentModifications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillScenarioCommitmentModifications` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillScenarioCommitmentModifications` | `xAmzTargetListBillScenarioCommitmentModificationsSchema` | `src/models/xamz-target-list-bill-scenario-commitment-modifications.ts` |

