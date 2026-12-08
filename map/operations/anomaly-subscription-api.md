<!-- Generated file — do not edit; regenerated with the SDK. -->

# AnomalySubscriptionApi — operations

Accessor: `client.anomalySubscriptionApi` · Source: `src/resources/anomaly-subscription-api.ts` · 4 operations · Request and error types: namespace `AnomalySubscriptionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAnomalySubscription2

- **Signature**: `createAnomalySubscription2(request: AnomalySubscriptionApi.CreateAnomalySubscription2Request, options?: RequestOptions): ApiPromise<undefined, AnomalySubscriptionApi.CreateAnomalySubscription2Error>`
- **Wire**: `POST /#CreateAnomalySubscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalySubscriptionApi.CreateAnomalySubscription2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalySubscriptionApi.CreateAnomalySubscription2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateAnomalySubscription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateAnomalySubscription` | `xAmzTargetCreateAnomalySubscriptionSchema` | `src/models/xamz-target-create-anomaly-subscription.ts` |

### deleteAnomalySubscription

- **Signature**: `deleteAnomalySubscription(request: AnomalySubscriptionApi.DeleteAnomalySubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, AnomalySubscriptionApi.DeleteAnomalySubscriptionError>`
- **Wire**: `POST /#DeleteAnomalySubscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalySubscriptionApi.DeleteAnomalySubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalySubscriptionApi.DeleteAnomalySubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAnomalySubscription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAnomalySubscription` | `xAmzTargetDeleteAnomalySubscriptionSchema` | `src/models/xamz-target-delete-anomaly-subscription.ts` |

### getAnomalySubscriptions

- **Signature**: `getAnomalySubscriptions(request: AnomalySubscriptionApi.GetAnomalySubscriptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AnomalySubscriptionApi.GetAnomalySubscriptionsError>`
- **Wire**: `POST /#GetAnomalySubscriptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalySubscriptionApi.GetAnomalySubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalySubscriptionApi.GetAnomalySubscriptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAnomalySubscriptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAnomalySubscriptions` | `xAmzTargetGetAnomalySubscriptionsSchema` | `src/models/xamz-target-get-anomaly-subscriptions.ts` |

### updateAnomalySubscription

- **Signature**: `updateAnomalySubscription(request: AnomalySubscriptionApi.UpdateAnomalySubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, AnomalySubscriptionApi.UpdateAnomalySubscriptionError>`
- **Wire**: `POST /#UpdateAnomalySubscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalySubscriptionApi.UpdateAnomalySubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalySubscriptionApi.UpdateAnomalySubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAnomalySubscription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAnomalySubscription` | `xAmzTargetUpdateAnomalySubscriptionSchema` | `src/models/xamz-target-update-anomaly-subscription.ts` |

