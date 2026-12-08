<!-- Generated file — do not edit; regenerated with the SDK. -->

# CostAndUsage — operations

Accessor: `client.costAndUsage` · Source: `src/resources/cost-and-usage.ts` · 3 operations · Request and error types: namespace `CostAndUsage`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCostAndUsage

- **Signature**: `getCostAndUsage(request: CostAndUsage.GetCostAndUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, CostAndUsage.GetCostAndUsageError>`
- **Wire**: `POST /#GetCostAndUsage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostAndUsage.GetCostAndUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostAndUsage.GetCostAndUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceCostAndUsageApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceCostAndUsageApi` | `xAmzTargetAwsCostExplorerServiceCostAndUsageApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-cost-and-usage-api.ts` |

### getCostAndUsageWithResources

- **Signature**: `getCostAndUsageWithResources(request: CostAndUsage.GetCostAndUsageWithResourcesRequestParams, options?: RequestOptions): ApiPromise<undefined, CostAndUsage.GetCostAndUsageWithResourcesError>`
- **Wire**: `POST /#GetCostAndUsageWithResources`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostAndUsage.GetCostAndUsageWithResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostAndUsage.GetCostAndUsageWithResourcesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCostAndUsageWithResources` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCostAndUsageWithResources` | `xAmzTargetGetCostAndUsageWithResourcesSchema` | `src/models/xamz-target-get-cost-and-usage-with-resources.ts` |

### getDimensionValues

- **Signature**: `getDimensionValues(request: CostAndUsage.GetDimensionValuesRequestParams, options?: RequestOptions): ApiPromise<undefined, CostAndUsage.GetDimensionValuesError>`
- **Wire**: `POST /#GetDimensionValues`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostAndUsage.GetDimensionValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostAndUsage.GetDimensionValuesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDimensionValues` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDimensionValues` | `xAmzTargetGetDimensionValuesSchema` | `src/models/xamz-target-get-dimension-values.ts` |

