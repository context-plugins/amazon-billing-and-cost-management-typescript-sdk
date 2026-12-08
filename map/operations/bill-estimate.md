<!-- Generated file — do not edit; regenerated with the SDK. -->

# BillEstimate — operations

Accessor: `client.billEstimate` · Source: `src/resources/bill-estimate.ts` · 5 operations · Request and error types: namespace `BillEstimate`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBillEstimate

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createBillEstimate(request: BillEstimate.CreateBillEstimateRequestParams, options?: RequestOptions): ApiPromise<undefined, BillEstimate.CreateBillEstimateError>`
- **Wire**: `POST /#CreateBillEstimate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillEstimate.CreateBillEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillEstimate.CreateBillEstimateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceBillEstimateApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceBillEstimateApi` | `xAmzTargetAwsCostExplorerServiceBillEstimateApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-bill-estimate-api.ts` |

### deleteBillEstimate

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteBillEstimate(request: BillEstimate.DeleteBillEstimateRequestParams, options?: RequestOptions): ApiPromise<undefined, BillEstimate.DeleteBillEstimateError>`
- **Wire**: `POST /#DeleteBillEstimate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillEstimate.DeleteBillEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillEstimate.DeleteBillEstimateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBillEstimate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBillEstimate` | `xAmzTargetDeleteBillEstimateSchema` | `src/models/xamz-target-delete-bill-estimate.ts` |

### getBillEstimate

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBillEstimate(request: BillEstimate.GetBillEstimateRequestParams, options?: RequestOptions): ApiPromise<undefined, BillEstimate.GetBillEstimateError>`
- **Wire**: `POST /#GetBillEstimate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillEstimate.GetBillEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillEstimate.GetBillEstimateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBillEstimate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBillEstimate` | `xAmzTargetGetBillEstimateSchema` | `src/models/xamz-target-get-bill-estimate.ts` |

### listBillEstimates

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillEstimates(request: BillEstimate.ListBillEstimatesRequestParams, options?: RequestOptions): ApiPromise<undefined, BillEstimate.ListBillEstimatesError>`
- **Wire**: `POST /#ListBillEstimates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillEstimate.ListBillEstimatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillEstimate.ListBillEstimatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillEstimates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillEstimates` | `xAmzTargetListBillEstimatesSchema` | `src/models/xamz-target-list-bill-estimates.ts` |

### updateBillEstimate

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateBillEstimate(request: BillEstimate.UpdateBillEstimateRequestParams, options?: RequestOptions): ApiPromise<undefined, BillEstimate.UpdateBillEstimateError>`
- **Wire**: `POST /#UpdateBillEstimate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillEstimate.UpdateBillEstimateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillEstimate.UpdateBillEstimateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateBillEstimate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateBillEstimate` | `xAmzTargetUpdateBillEstimateSchema` | `src/models/xamz-target-update-bill-estimate.ts` |

