<!-- Generated file — do not edit; regenerated with the SDK. -->

# BillScenario — operations

Accessor: `client.billScenario` · Source: `src/resources/bill-scenario.ts` · 5 operations · Request and error types: namespace `BillScenario`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBillScenario

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createBillScenario(request: BillScenario.CreateBillScenarioRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenario.CreateBillScenarioError>`
- **Wire**: `POST /#CreateBillScenario`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenario.CreateBillScenarioError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error402"` [402] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenario.CreateBillScenarioRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceBillScenarioApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceBillScenarioApi` | `xAmzTargetAwsCostExplorerServiceBillScenarioApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-bill-scenario-api.ts` |

### deleteBillScenario

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteBillScenario(request: BillScenario.DeleteBillScenarioRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenario.DeleteBillScenarioError>`
- **Wire**: `POST /#DeleteBillScenario`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenario.DeleteBillScenarioError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenario.DeleteBillScenarioRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBillScenario` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBillScenario` | `xAmzTargetDeleteBillScenarioSchema` | `src/models/xamz-target-delete-bill-scenario.ts` |

### getBillScenario

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBillScenario(request: BillScenario.GetBillScenarioRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenario.GetBillScenarioError>`
- **Wire**: `POST /#GetBillScenario`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenario.GetBillScenarioError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenario.GetBillScenarioRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBillScenario` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBillScenario` | `xAmzTargetGetBillScenarioSchema` | `src/models/xamz-target-get-bill-scenario.ts` |

### listBillScenarios

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillScenarios(request: BillScenario.ListBillScenariosRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenario.ListBillScenariosError>`
- **Wire**: `POST /#ListBillScenarios`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenario.ListBillScenariosError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenario.ListBillScenariosRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillScenarios` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillScenarios` | `xAmzTargetListBillScenariosSchema` | `src/models/xamz-target-list-bill-scenarios.ts` |

### updateBillScenario

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateBillScenario(request: BillScenario.UpdateBillScenarioRequestParams, options?: RequestOptions): ApiPromise<undefined, BillScenario.UpdateBillScenarioError>`
- **Wire**: `POST /#UpdateBillScenario`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BillScenario.UpdateBillScenarioError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BillScenario.UpdateBillScenarioRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateBillScenario` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateBillScenario` | `xAmzTargetUpdateBillScenarioSchema` | `src/models/xamz-target-update-bill-scenario.ts` |

