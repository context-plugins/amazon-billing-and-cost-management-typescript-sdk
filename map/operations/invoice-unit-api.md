<!-- Generated file — do not edit; regenerated with the SDK. -->

# InvoiceUnitApi — operations

Accessor: `client.invoiceUnitApi` · Source: `src/resources/invoice-unit-api.ts` · 5 operations · Request and error types: namespace `InvoiceUnitApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createInvoiceUnit

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createInvoiceUnit(request: InvoiceUnitApi.CreateInvoiceUnitRequestParams, options?: RequestOptions): ApiPromise<undefined, InvoiceUnitApi.CreateInvoiceUnitError>`
- **Wire**: `POST /#CreateInvoiceUnit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `InvoiceUnitApi.CreateInvoiceUnitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvoiceUnitApi.CreateInvoiceUnitRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceInvoiceUnitApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceInvoiceUnitApi` | `xAmzTargetAwsCostExplorerServiceInvoiceUnitApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-invoice-unit-api.ts` |

### deleteInvoiceUnit

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteInvoiceUnit(request: InvoiceUnitApi.DeleteInvoiceUnitRequestParams, options?: RequestOptions): ApiPromise<undefined, InvoiceUnitApi.DeleteInvoiceUnitError>`
- **Wire**: `POST /#DeleteInvoiceUnit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `InvoiceUnitApi.DeleteInvoiceUnitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvoiceUnitApi.DeleteInvoiceUnitRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteInvoiceUnit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteInvoiceUnit` | `xAmzTargetDeleteInvoiceUnitSchema` | `src/models/xamz-target-delete-invoice-unit.ts` |

### getInvoiceUnit

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInvoiceUnit(request: InvoiceUnitApi.GetInvoiceUnitRequestParams, options?: RequestOptions): ApiPromise<undefined, InvoiceUnitApi.GetInvoiceUnitError>`
- **Wire**: `POST /#GetInvoiceUnit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `InvoiceUnitApi.GetInvoiceUnitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvoiceUnitApi.GetInvoiceUnitRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInvoiceUnit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInvoiceUnit` | `xAmzTargetGetInvoiceUnitSchema` | `src/models/xamz-target-get-invoice-unit.ts` |

### listInvoiceUnits

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInvoiceUnits(request: InvoiceUnitApi.ListInvoiceUnitsRequestParams, options?: RequestOptions): ApiPromise<undefined, InvoiceUnitApi.ListInvoiceUnitsError>`
- **Wire**: `POST /#ListInvoiceUnits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `InvoiceUnitApi.ListInvoiceUnitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvoiceUnitApi.ListInvoiceUnitsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInvoiceUnits` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInvoiceUnits` | `xAmzTargetListInvoiceUnitsSchema` | `src/models/xamz-target-list-invoice-units.ts` |

### updateInvoiceUnit

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateInvoiceUnit(request: InvoiceUnitApi.UpdateInvoiceUnitRequestParams, options?: RequestOptions): ApiPromise<undefined, InvoiceUnitApi.UpdateInvoiceUnitError>`
- **Wire**: `POST /#UpdateInvoiceUnit`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `InvoiceUnitApi.UpdateInvoiceUnitError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InvoiceUnitApi.UpdateInvoiceUnitRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateInvoiceUnit` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateInvoiceUnit` | `xAmzTargetUpdateInvoiceUnitSchema` | `src/models/xamz-target-update-invoice-unit.ts` |

