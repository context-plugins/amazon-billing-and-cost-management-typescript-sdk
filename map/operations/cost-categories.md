<!-- Generated file — do not edit; regenerated with the SDK. -->

# CostCategories — operations

Accessor: `client.costCategories` · Source: `src/resources/cost-categories.ts` · 3 operations · Request and error types: namespace `CostCategories`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCostCategoryDefinition

- **Signature**: `createCostCategoryDefinition(request: CostCategories.CreateCostCategoryDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, CostCategories.CreateCostCategoryDefinitionError>`
- **Wire**: `POST /#CreateCostCategoryDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostCategories.CreateCostCategoryDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostCategories.CreateCostCategoryDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateCostCategoryDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateCostCategoryDefinition` | `xAmzTargetCreateCostCategoryDefinitionSchema` | `src/models/xamz-target-create-cost-category-definition.ts` |

### getCostCategories

- **Signature**: `getCostCategories(request: CostCategories.GetCostCategoriesRequestParams, options?: RequestOptions): ApiPromise<undefined, CostCategories.GetCostCategoriesError>`
- **Wire**: `POST /#GetCostCategories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostCategories.GetCostCategoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostCategories.GetCostCategoriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceCostCategoriesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceCostCategoriesApi` | `xAmzTargetAwsCostExplorerServiceCostCategoriesApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-cost-categories-api.ts` |

### listCostCategoryDefinitions

- **Signature**: `listCostCategoryDefinitions(request: CostCategories.ListCostCategoryDefinitionsRequestParams, options?: RequestOptions): ApiPromise<undefined, CostCategories.ListCostCategoryDefinitionsError>`
- **Wire**: `POST /#ListCostCategoryDefinitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `CostCategories.ListCostCategoryDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CostCategories.ListCostCategoryDefinitionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCostCategoryDefinitions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCostCategoryDefinitions` | `xAmzTargetListCostCategoryDefinitionsSchema` | `src/models/xamz-target-list-cost-category-definitions.ts` |

