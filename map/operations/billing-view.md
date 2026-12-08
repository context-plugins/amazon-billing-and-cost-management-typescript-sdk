<!-- Generated file — do not edit; regenerated with the SDK. -->

# BillingView — operations

Accessor: `client.billingView` · Source: `src/resources/billing-view.ts` · 5 operations · Request and error types: namespace `BillingView`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBillingView

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createBillingView(request: BillingView.CreateBillingViewRequestParams, options?: RequestOptions): ApiPromise<undefined, BillingView.CreateBillingViewError>`
- **Wire**: `POST /#CreateBillingView`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillingView.CreateBillingViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingView.CreateBillingViewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceBillingViewApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceBillingViewApi` | `xAmzTargetAwsCostExplorerServiceBillingViewApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-billing-view-api.ts` |

### deleteBillingView

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteBillingView(request: BillingView.DeleteBillingViewRequestParams, options?: RequestOptions): ApiPromise<undefined, BillingView.DeleteBillingViewError>`
- **Wire**: `POST /#DeleteBillingView`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillingView.DeleteBillingViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingView.DeleteBillingViewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBillingView` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBillingView` | `xAmzTargetDeleteBillingViewSchema` | `src/models/xamz-target-delete-billing-view.ts` |

### getBillingView

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBillingView(request: BillingView.GetBillingViewRequestParams, options?: RequestOptions): ApiPromise<undefined, BillingView.GetBillingViewError>`
- **Wire**: `POST /#GetBillingView`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillingView.GetBillingViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingView.GetBillingViewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBillingView` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBillingView` | `xAmzTargetGetBillingViewSchema` | `src/models/xamz-target-get-billing-view.ts` |

### listBillingViews

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillingViews(request: BillingView.ListBillingViewsRequestParams, options?: RequestOptions): ApiPromise<undefined, BillingView.ListBillingViewsError>`
- **Wire**: `POST /#ListBillingViews`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillingView.ListBillingViewsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingView.ListBillingViewsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillingViews` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillingViews` | `xAmzTargetListBillingViewsSchema` | `src/models/xamz-target-list-billing-views.ts` |

### updateBillingView

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateBillingView(request: BillingView.UpdateBillingViewRequestParams, options?: RequestOptions): ApiPromise<undefined, BillingView.UpdateBillingViewError>`
- **Wire**: `POST /#UpdateBillingView`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillingView.UpdateBillingViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillingView.UpdateBillingViewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateBillingView` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateBillingView` | `xAmzTargetUpdateBillingViewSchema` | `src/models/xamz-target-update-billing-view.ts` |

