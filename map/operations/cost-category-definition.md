<!-- Generated file — do not edit; regenerated with the SDK. -->

# CostCategoryDefinition — operations

Accessor: `client.costCategoryDefinition` · Source: `src/resources/cost-category-definition.ts` · 5 operations · Request and error types: namespace `CostCategoryDefinition`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCostCategoryDefinition2

- **Signature**: `createCostCategoryDefinition2(request: CostCategoryDefinition.CreateCostCategoryDefinition2Request, options?: RequestOptions): ApiPromise<undefined, CostCategoryDefinition.CreateCostCategoryDefinition2Error>`
- **Wire**: `POST /#CreateCostCategoryDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostCategoryDefinition.CreateCostCategoryDefinition2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostCategoryDefinition.CreateCostCategoryDefinition2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCostCategoryDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCostCategoryDefinition` | `xAmzTargetCreateCostCategoryDefinitionSchema` | `src/models/xamz-target-create-cost-category-definition.ts` |

### deleteCostCategoryDefinition

- **Signature**: `deleteCostCategoryDefinition(request: CostCategoryDefinition.DeleteCostCategoryDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, CostCategoryDefinition.DeleteCostCategoryDefinitionError>`
- **Wire**: `POST /#DeleteCostCategoryDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostCategoryDefinition.DeleteCostCategoryDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostCategoryDefinition.DeleteCostCategoryDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCostCategoryDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCostCategoryDefinition` | `xAmzTargetDeleteCostCategoryDefinitionSchema` | `src/models/xamz-target-delete-cost-category-definition.ts` |

### describeCostCategoryDefinition

- **Signature**: `describeCostCategoryDefinition(request: CostCategoryDefinition.DescribeCostCategoryDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, CostCategoryDefinition.DescribeCostCategoryDefinitionError>`
- **Wire**: `POST /#DescribeCostCategoryDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostCategoryDefinition.DescribeCostCategoryDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostCategoryDefinition.DescribeCostCategoryDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeCostCategoryDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeCostCategoryDefinition` | `xAmzTargetDescribeCostCategoryDefinitionSchema` | `src/models/xamz-target-describe-cost-category-definition.ts` |

### listCostCategoryDefinitions2

- **Signature**: `listCostCategoryDefinitions2(request: CostCategoryDefinition.ListCostCategoryDefinitions2Request, options?: RequestOptions): ApiPromise<undefined, CostCategoryDefinition.ListCostCategoryDefinitions2Error>`
- **Wire**: `POST /#ListCostCategoryDefinitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostCategoryDefinition.ListCostCategoryDefinitions2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostCategoryDefinition.ListCostCategoryDefinitions2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCostCategoryDefinitions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCostCategoryDefinitions` | `xAmzTargetListCostCategoryDefinitionsSchema` | `src/models/xamz-target-list-cost-category-definitions.ts` |

### updateCostCategoryDefinition

- **Signature**: `updateCostCategoryDefinition(request: CostCategoryDefinition.UpdateCostCategoryDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, CostCategoryDefinition.UpdateCostCategoryDefinitionError>`
- **Wire**: `POST /#UpdateCostCategoryDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostCategoryDefinition.UpdateCostCategoryDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostCategoryDefinition.UpdateCostCategoryDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCostCategoryDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCostCategoryDefinition` | `xAmzTargetUpdateCostCategoryDefinitionSchema` | `src/models/xamz-target-update-cost-category-definition.ts` |

