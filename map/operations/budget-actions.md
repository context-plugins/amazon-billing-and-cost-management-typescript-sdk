<!-- Generated file — do not edit; regenerated with the SDK. -->

# BudgetActions — operations

Accessor: `client.budgetActions` · Source: `src/resources/budget-actions.ts` · 7 operations · Request and error types: namespace `BudgetActions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createBudgetAction

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createBudgetAction(request: BudgetActions.CreateBudgetActionRequestParams, options?: RequestOptions): ApiPromise<undefined, BudgetActions.CreateBudgetActionError>`
- **Wire**: `POST /#CreateBudgetAction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BudgetActions.CreateBudgetActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error405"` [405] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BudgetActions.CreateBudgetActionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceBudgetActionsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceBudgetActionsApi` | `xAmzTargetAwsCostExplorerServiceBudgetActionsApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-budget-actions-api.ts` |

### deleteBudgetAction

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteBudgetAction(request: BudgetActions.DeleteBudgetActionRequestParams, options?: RequestOptions): ApiPromise<undefined, BudgetActions.DeleteBudgetActionError>`
- **Wire**: `POST /#DeleteBudgetAction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BudgetActions.DeleteBudgetActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error423"` [423] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BudgetActions.DeleteBudgetActionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteBudgetAction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteBudgetAction` | `xAmzTargetDeleteBudgetActionSchema` | `src/models/xamz-target-delete-budget-action.ts` |

### describeBudgetAction

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeBudgetAction(request: BudgetActions.DescribeBudgetActionRequestParams, options?: RequestOptions): ApiPromise<undefined, BudgetActions.DescribeBudgetActionError>`
- **Wire**: `POST /#DescribeBudgetAction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BudgetActions.DescribeBudgetActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BudgetActions.DescribeBudgetActionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBudgetAction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBudgetAction` | `xAmzTargetDescribeBudgetActionSchema` | `src/models/xamz-target-describe-budget-action.ts` |

### describeBudgetActionsForAccount

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeBudgetActionsForAccount(request: BudgetActions.DescribeBudgetActionsForAccountRequestParams, options?: RequestOptions): ApiPromise<undefined, BudgetActions.DescribeBudgetActionsForAccountError>`
- **Wire**: `POST /#DescribeBudgetActionsForAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BudgetActions.DescribeBudgetActionsForAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BudgetActions.DescribeBudgetActionsForAccountRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBudgetActionsForAccount` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBudgetActionsForAccount` | `xAmzTargetDescribeBudgetActionsForAccountSchema` | `src/models/xamz-target-describe-budget-actions-for-account.ts` |

### describeBudgetActionsForBudget

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeBudgetActionsForBudget(request: BudgetActions.DescribeBudgetActionsForBudgetRequestParams, options?: RequestOptions): ApiPromise<undefined, BudgetActions.DescribeBudgetActionsForBudgetError>`
- **Wire**: `POST /#DescribeBudgetActionsForBudget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BudgetActions.DescribeBudgetActionsForBudgetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BudgetActions.DescribeBudgetActionsForBudgetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBudgetActionsForBudget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBudgetActionsForBudget` | `xAmzTargetDescribeBudgetActionsForBudgetSchema` | `src/models/xamz-target-describe-budget-actions-for-budget.ts` |

### executeBudgetAction

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `executeBudgetAction(request: BudgetActions.ExecuteBudgetActionRequestParams, options?: RequestOptions): ApiPromise<undefined, BudgetActions.ExecuteBudgetActionError>`
- **Wire**: `POST /#ExecuteBudgetAction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BudgetActions.ExecuteBudgetActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error423"` [423] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BudgetActions.ExecuteBudgetActionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExecuteBudgetAction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExecuteBudgetAction` | `xAmzTargetExecuteBudgetActionSchema` | `src/models/xamz-target-execute-budget-action.ts` |

### updateBudgetAction

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateBudgetAction(request: BudgetActions.UpdateBudgetActionRequestParams, options?: RequestOptions): ApiPromise<undefined, BudgetActions.UpdateBudgetActionError>`
- **Wire**: `POST /#UpdateBudgetAction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `BudgetActions.UpdateBudgetActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error423"` [423] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `BudgetActions.UpdateBudgetActionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateBudgetAction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateBudgetAction` | `xAmzTargetUpdateBudgetActionSchema` | `src/models/xamz-target-update-budget-action.ts` |

