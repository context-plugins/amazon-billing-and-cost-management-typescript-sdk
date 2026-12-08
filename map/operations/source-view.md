<!-- Generated file — do not edit; regenerated with the SDK. -->

# SourceView — operations

Accessor: `client.sourceView` · Source: `src/resources/source-view.ts` · 3 operations · Request and error types: namespace `SourceView`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateSourceViews

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateSourceViews(request: SourceView.AssociateSourceViewsRequestParams, options?: RequestOptions): ApiPromise<undefined, SourceView.AssociateSourceViewsError>`
- **Wire**: `POST /#AssociateSourceViews`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `SourceView.AssociateSourceViewsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceView.AssociateSourceViewsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceSourceViewApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceSourceViewApi` | `xAmzTargetAwsCostExplorerServiceSourceViewApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-source-view-api.ts` |

### disassociateSourceViews

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateSourceViews(request: SourceView.DisassociateSourceViewsRequestParams, options?: RequestOptions): ApiPromise<undefined, SourceView.DisassociateSourceViewsError>`
- **Wire**: `POST /#DisassociateSourceViews`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `SourceView.DisassociateSourceViewsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceView.DisassociateSourceViewsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateSourceViews` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateSourceViews` | `xAmzTargetDisassociateSourceViewsSchema` | `src/models/xamz-target-disassociate-source-views.ts` |

### listSourceViewsForBillingView

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSourceViewsForBillingView(request: SourceView.ListSourceViewsForBillingViewRequestParams, options?: RequestOptions): ApiPromise<undefined, SourceView.ListSourceViewsForBillingViewError>`
- **Wire**: `POST /#ListSourceViewsForBillingView`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `SourceView.ListSourceViewsForBillingViewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SourceView.ListSourceViewsForBillingViewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSourceViewsForBillingView` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSourceViewsForBillingView` | `xAmzTargetListSourceViewsForBillingViewSchema` | `src/models/xamz-target-list-source-views-for-billing-view.ts` |

