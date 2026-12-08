<!-- Generated file — do not edit; regenerated with the SDK. -->

# ProcurementPortalPreferenceApi — operations

Accessor: `client.procurementPortalPreferenceApi` · Source: `src/resources/procurement-portal-preference-api.ts` · 5 operations · Request and error types: namespace `ProcurementPortalPreferenceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createProcurementPortalPreference

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createProcurementPortalPreference(request: ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceRequestParams, options?: RequestOptions): ApiPromise<undefined, ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceError>`
- **Wire**: `POST /#CreateProcurementPortalPreference`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi` | `xAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-procurement-portal-preference-api.ts` |

### deleteProcurementPortalPreference

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteProcurementPortalPreference(request: ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceRequestParams, options?: RequestOptions): ApiPromise<undefined, ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceError>`
- **Wire**: `POST /#DeleteProcurementPortalPreference`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteProcurementPortalPreference` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteProcurementPortalPreference` | `xAmzTargetDeleteProcurementPortalPreferenceSchema` | `src/models/xamz-target-delete-procurement-portal-preference.ts` |

### getProcurementPortalPreference

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getProcurementPortalPreference(request: ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceRequestParams, options?: RequestOptions): ApiPromise<undefined, ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceError>`
- **Wire**: `POST /#GetProcurementPortalPreference`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetProcurementPortalPreference` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetProcurementPortalPreference` | `xAmzTargetGetProcurementPortalPreferenceSchema` | `src/models/xamz-target-get-procurement-portal-preference.ts` |

### listProcurementPortalPreferences

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProcurementPortalPreferences(request: ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesError>`
- **Wire**: `POST /#ListProcurementPortalPreferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProcurementPortalPreferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProcurementPortalPreferences` | `xAmzTargetListProcurementPortalPreferencesSchema` | `src/models/xamz-target-list-procurement-portal-preferences.ts` |

### putProcurementPortalPreference

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putProcurementPortalPreference(request: ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceRequestParams, options?: RequestOptions): ApiPromise<undefined, ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceError>`
- **Wire**: `POST /#PutProcurementPortalPreference`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutProcurementPortalPreference` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutProcurementPortalPreference` | `xAmzTargetPutProcurementPortalPreferenceSchema` | `src/models/xamz-target-put-procurement-portal-preference.ts` |

