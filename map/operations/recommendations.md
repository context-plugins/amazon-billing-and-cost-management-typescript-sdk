<!-- Generated file — do not edit; regenerated with the SDK. -->

# Recommendations — operations

Accessor: `client.recommendations` · Source: `src/resources/recommendations.ts` · 5 operations · Request and error types: namespace `Recommendations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getRecommendation

- **Server**: `septenary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getRecommendation(request: Recommendations.GetRecommendationRequestParams, options?: RequestOptions): ApiPromise<undefined, Recommendations.GetRecommendationError>`
- **Wire**: `POST /#GetRecommendation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Recommendations.GetRecommendationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recommendations.GetRecommendationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceRecommendationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceRecommendationsApi` | `xAmzTargetAwsCostExplorerServiceRecommendationsApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-recommendations-api.ts` |

### getReservationPurchaseRecommendation

- **Signature**: `getReservationPurchaseRecommendation(request: Recommendations.GetReservationPurchaseRecommendationRequestParams, options?: RequestOptions): ApiPromise<undefined, Recommendations.GetReservationPurchaseRecommendationError>`
- **Wire**: `POST /#GetReservationPurchaseRecommendation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Recommendations.GetReservationPurchaseRecommendationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recommendations.GetReservationPurchaseRecommendationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetReservationPurchaseRecommendation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetReservationPurchaseRecommendation` | `xAmzTargetGetReservationPurchaseRecommendationSchema` | `src/models/xamz-target-get-reservation-purchase-recommendation.ts` |

### getRightsizingRecommendation

- **Signature**: `getRightsizingRecommendation(request: Recommendations.GetRightsizingRecommendationRequestParams, options?: RequestOptions): ApiPromise<undefined, Recommendations.GetRightsizingRecommendationError>`
- **Wire**: `POST /#GetRightsizingRecommendation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Recommendations.GetRightsizingRecommendationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recommendations.GetRightsizingRecommendationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRightsizingRecommendation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRightsizingRecommendation` | `xAmzTargetGetRightsizingRecommendationSchema` | `src/models/xamz-target-get-rightsizing-recommendation.ts` |

### getSavingsPlansPurchaseRecommendation

- **Signature**: `getSavingsPlansPurchaseRecommendation(request: Recommendations.GetSavingsPlansPurchaseRecommendationRequestParams, options?: RequestOptions): ApiPromise<undefined, Recommendations.GetSavingsPlansPurchaseRecommendationError>`
- **Wire**: `POST /#GetSavingsPlansPurchaseRecommendation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Recommendations.GetSavingsPlansPurchaseRecommendationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recommendations.GetSavingsPlansPurchaseRecommendationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSavingsPlansPurchaseRecommendation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSavingsPlansPurchaseRecommendation` | `xAmzTargetGetSavingsPlansPurchaseRecommendationSchema` | `src/models/xamz-target-get-savings-plans-purchase-recommendation.ts` |

### listRecommendations

- **Server**: `septenary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRecommendations(request: Recommendations.ListRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Recommendations.ListRecommendationsError>`
- **Wire**: `POST /#ListRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Recommendations.ListRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Recommendations.ListRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRecommendations` | `xAmzTargetListRecommendationsSchema` | `src/models/xamz-target-list-recommendations.ts` |

