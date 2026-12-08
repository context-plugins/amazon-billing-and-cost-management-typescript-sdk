<!-- Generated file — do not edit; regenerated with the SDK. -->

# BillScenarioUsageModification — operations

Accessor: `client.billScenarioUsageModification` · Source: `src/resources/bill-scenario-usage-modification.ts` · 4 operations · Request and error types: namespace `BillScenarioUsageModification`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchCreateBillScenarioUsageModification

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchCreateBillScenarioUsageModification(request: BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationApiError>`
- **Wire**: `POST /#BatchCreateBillScenarioUsageModification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi` | `xAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-bill-scenario-usage-modification-api.ts` |

### batchDeleteBillScenarioUsageModification

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchDeleteBillScenarioUsageModification(request: BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationApiError>`
- **Wire**: `POST /#BatchDeleteBillScenarioUsageModification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDeleteBillScenarioUsageModification` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDeleteBillScenarioUsageModification` | `xAmzTargetBatchDeleteBillScenarioUsageModificationSchema` | `src/models/xamz-target-batch-delete-bill-scenario-usage-modification.ts` |

### batchUpdateBillScenarioUsageModification

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchUpdateBillScenarioUsageModification(request: BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationApiError>`
- **Wire**: `POST /#BatchUpdateBillScenarioUsageModification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchUpdateBillScenarioUsageModification` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchUpdateBillScenarioUsageModification` | `xAmzTargetBatchUpdateBillScenarioUsageModificationSchema` | `src/models/xamz-target-batch-update-bill-scenario-usage-modification.ts` |

### listBillScenarioUsageModifications

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillScenarioUsageModifications(request: BillScenarioUsageModification.ListBillScenarioUsageModificationsRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenarioUsageModification.ListBillScenarioUsageModificationsError>`
- **Wire**: `POST /#ListBillScenarioUsageModifications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenarioUsageModification.ListBillScenarioUsageModificationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenarioUsageModification.ListBillScenarioUsageModificationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillScenarioUsageModifications` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillScenarioUsageModifications` | `xAmzTargetListBillScenarioUsageModificationsSchema` | `src/models/xamz-target-list-bill-scenario-usage-modifications.ts` |

