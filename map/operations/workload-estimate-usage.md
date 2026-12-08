<!-- Generated file — do not edit; regenerated with the SDK. -->

# WorkloadEstimateUsage — operations

Accessor: `client.workloadEstimateUsage` · Source: `src/resources/workload-estimate-usage.ts` · 4 operations · Request and error types: namespace `WorkloadEstimateUsage`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchCreateWorkloadEstimateUsage

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchCreateWorkloadEstimateUsage(request: WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageApiError>`
- **Wire**: `POST /#BatchCreateWorkloadEstimateUsage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi` | `xAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-workload-estimate-usage-api.ts` |

### batchDeleteWorkloadEstimateUsage

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchDeleteWorkloadEstimateUsage(request: WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageApiError>`
- **Wire**: `POST /#BatchDeleteWorkloadEstimateUsage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchDeleteWorkloadEstimateUsage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchDeleteWorkloadEstimateUsage` | `xAmzTargetBatchDeleteWorkloadEstimateUsageSchema` | `src/models/xamz-target-batch-delete-workload-estimate-usage.ts` |

### batchUpdateWorkloadEstimateUsage

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchUpdateWorkloadEstimateUsage(request: WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageApiError>`
- **Wire**: `POST /#BatchUpdateWorkloadEstimateUsage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchUpdateWorkloadEstimateUsage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchUpdateWorkloadEstimateUsage` | `xAmzTargetBatchUpdateWorkloadEstimateUsageSchema` | `src/models/xamz-target-batch-update-workload-estimate-usage.ts` |

### listWorkloadEstimateUsage

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listWorkloadEstimateUsage(request: WorkloadEstimateUsage.ListWorkloadEstimateUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadEstimateUsage.ListWorkloadEstimateUsageError>`
- **Wire**: `POST /#ListWorkloadEstimateUsage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `WorkloadEstimateUsage.ListWorkloadEstimateUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEstimateUsage.ListWorkloadEstimateUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListWorkloadEstimateUsage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListWorkloadEstimateUsage` | `xAmzTargetListWorkloadEstimateUsageSchema` | `src/models/xamz-target-list-workload-estimate-usage.ts` |

