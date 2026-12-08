<!-- Generated file — do not edit; regenerated with the SDK. -->

# Budgets — operations

Accessor: `client.budgets` · Source: `src/resources/budgets.ts` · 5 operations · Request and error types: namespace `Budgets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBudget

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createBudget(request: Budgets.CreateBudgetRequestParams, options?: RequestOptions): ApiPromise<undefined, Budgets.CreateBudgetError>`
- **Wire**: `POST /#CreateBudget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Budgets.CreateBudgetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error405"` [405] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Budgets.CreateBudgetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceBudgetsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceBudgetsApi` | `xAmzTargetAwsCostExplorerServiceBudgetsApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-budgets-api.ts` |

### deleteBudget

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteBudget(request: Budgets.DeleteBudgetRequestParams, options?: RequestOptions): ApiPromise<undefined, Budgets.DeleteBudgetError>`
- **Wire**: `POST /#DeleteBudget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Budgets.DeleteBudgetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Budgets.DeleteBudgetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBudget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBudget` | `xAmzTargetDeleteBudgetSchema` | `src/models/xamz-target-delete-budget.ts` |

### describeBudget

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeBudget(request: Budgets.DescribeBudgetRequestParams, options?: RequestOptions): ApiPromise<undefined, Budgets.DescribeBudgetError>`
- **Wire**: `POST /#DescribeBudget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Budgets.DescribeBudgetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Budgets.DescribeBudgetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBudget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBudget` | `xAmzTargetDescribeBudgetSchema` | `src/models/xamz-target-describe-budget.ts` |

### describeBudgets

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeBudgets(request: Budgets.DescribeBudgetsRequestParams, options?: RequestOptions): ApiPromise<undefined, Budgets.DescribeBudgetsError>`
- **Wire**: `POST /#DescribeBudgets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Budgets.DescribeBudgetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Budgets.DescribeBudgetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBudgets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBudgets` | `xAmzTargetDescribeBudgetsSchema` | `src/models/xamz-target-describe-budgets.ts` |

### updateBudget

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateBudget(request: Budgets.UpdateBudgetRequestParams, options?: RequestOptions): ApiPromise<undefined, Budgets.UpdateBudgetError>`
- **Wire**: `POST /#UpdateBudget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Budgets.UpdateBudgetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Budgets.UpdateBudgetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateBudget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateBudget` | `xAmzTargetUpdateBudgetSchema` | `src/models/xamz-target-update-budget.ts` |

