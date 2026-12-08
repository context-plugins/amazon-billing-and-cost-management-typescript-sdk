<!-- Generated file — do not edit; regenerated with the SDK. -->

# ExportApi — operations

Accessor: `client.exportApi` · Source: `src/resources/export-api.ts` · 5 operations · Request and error types: namespace `ExportApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createExport

- **Server**: `defaultAwsCostExplorerServiceExportApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createExport(request: ExportApi.CreateExportRequestParams, options?: RequestOptions): ApiPromise<undefined, ExportApi.CreateExportError>`
- **Wire**: `POST /#CreateExport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ExportApi.CreateExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportApi.CreateExportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceExportApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceExportApi` | `xAmzTargetAwsCostExplorerServiceExportApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-export-api.ts` |

### deleteExport

- **Server**: `defaultAwsCostExplorerServiceExportApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteExport(request: ExportApi.DeleteExportRequestParams, options?: RequestOptions): ApiPromise<undefined, ExportApi.DeleteExportError>`
- **Wire**: `POST /#DeleteExport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ExportApi.DeleteExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportApi.DeleteExportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteExport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteExport` | `xAmzTargetDeleteExportSchema` | `src/models/xamz-target-delete-export.ts` |

### getExport

- **Server**: `defaultAwsCostExplorerServiceExportApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getExport(request: ExportApi.GetExportRequestParams, options?: RequestOptions): ApiPromise<undefined, ExportApi.GetExportError>`
- **Wire**: `POST /#GetExport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ExportApi.GetExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportApi.GetExportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetExport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetExport` | `xAmzTargetGetExportSchema` | `src/models/xamz-target-get-export.ts` |

### listExports

- **Server**: `defaultAwsCostExplorerServiceExportApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listExports(request: ExportApi.ListExportsRequestParams, options?: RequestOptions): ApiPromise<undefined, ExportApi.ListExportsError>`
- **Wire**: `POST /#ListExports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ExportApi.ListExportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportApi.ListExportsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListExports` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListExports` | `xAmzTargetListExportsSchema` | `src/models/xamz-target-list-exports.ts` |

### updateExport

- **Server**: `defaultAwsCostExplorerServiceExportApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateExport(request: ExportApi.UpdateExportRequestParams, options?: RequestOptions): ApiPromise<undefined, ExportApi.UpdateExportError>`
- **Wire**: `POST /#UpdateExport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ExportApi.UpdateExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ExportApi.UpdateExportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateExport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateExport` | `xAmzTargetUpdateExportSchema` | `src/models/xamz-target-update-export.ts` |

