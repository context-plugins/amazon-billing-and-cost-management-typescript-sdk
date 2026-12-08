<!-- Generated file — do not edit; regenerated with the SDK. -->

# WorkloadEstimate — operations

Accessor: `client.workloadEstimate` · Source: `src/resources/workload-estimate.ts` · 5 operations · Request and error types: namespace `WorkloadEstimate`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWorkloadEstimate

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createWorkloadEstimate(request: WorkloadEstimate.CreateWorkloadEstimateRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadEstimate.CreateWorkloadEstimateError>`
- **Wire**: `POST /#CreateWorkloadEstimate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `WorkloadEstimate.CreateWorkloadEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error402"` [402] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEstimate.CreateWorkloadEstimateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi` | `xAmzTargetAwsCostExplorerServiceWorkloadEstimateApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-workload-estimate-api.ts` |

### deleteWorkloadEstimate

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteWorkloadEstimate(request: WorkloadEstimate.DeleteWorkloadEstimateRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadEstimate.DeleteWorkloadEstimateError>`
- **Wire**: `POST /#DeleteWorkloadEstimate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `WorkloadEstimate.DeleteWorkloadEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEstimate.DeleteWorkloadEstimateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteWorkloadEstimate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteWorkloadEstimate` | `xAmzTargetDeleteWorkloadEstimateSchema` | `src/models/xamz-target-delete-workload-estimate.ts` |

### getWorkloadEstimate

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getWorkloadEstimate(request: WorkloadEstimate.GetWorkloadEstimateRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadEstimate.GetWorkloadEstimateError>`
- **Wire**: `POST /#GetWorkloadEstimate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `WorkloadEstimate.GetWorkloadEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEstimate.GetWorkloadEstimateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetWorkloadEstimate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetWorkloadEstimate` | `xAmzTargetGetWorkloadEstimateSchema` | `src/models/xamz-target-get-workload-estimate.ts` |

### listWorkloadEstimates

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listWorkloadEstimates(request: WorkloadEstimate.ListWorkloadEstimatesRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadEstimate.ListWorkloadEstimatesError>`
- **Wire**: `POST /#ListWorkloadEstimates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `WorkloadEstimate.ListWorkloadEstimatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEstimate.ListWorkloadEstimatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListWorkloadEstimates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListWorkloadEstimates` | `xAmzTargetListWorkloadEstimatesSchema` | `src/models/xamz-target-list-workload-estimates.ts` |

### updateWorkloadEstimate

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateWorkloadEstimate(request: WorkloadEstimate.UpdateWorkloadEstimateRequestParams, options?: RequestOptions): ApiPromise<undefined, WorkloadEstimate.UpdateWorkloadEstimateError>`
- **Wire**: `POST /#UpdateWorkloadEstimate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `WorkloadEstimate.UpdateWorkloadEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WorkloadEstimate.UpdateWorkloadEstimateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateWorkloadEstimate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateWorkloadEstimate` | `xAmzTargetUpdateWorkloadEstimateSchema` | `src/models/xamz-target-update-workload-estimate.ts` |

