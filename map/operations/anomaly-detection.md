<!-- Generated file — do not edit; regenerated with the SDK. -->

# AnomalyDetection — operations

Accessor: `client.anomalyDetection` · Source: `src/resources/anomaly-detection.ts` · 3 operations · Request and error types: namespace `AnomalyDetection`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAnomalyMonitor

- **Signature**: `createAnomalyMonitor(request: AnomalyDetection.CreateAnomalyMonitorRequestParams, options?: RequestOptions): ApiPromise<undefined, AnomalyDetection.CreateAnomalyMonitorError>`
- **Wire**: `POST /#CreateAnomalyMonitor`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalyDetection.CreateAnomalyMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyDetection.CreateAnomalyMonitorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### createAnomalySubscription

- **Signature**: `createAnomalySubscription(request: AnomalyDetection.CreateAnomalySubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, AnomalyDetection.CreateAnomalySubscriptionError>`
- **Wire**: `POST /#CreateAnomalySubscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalyDetection.CreateAnomalySubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyDetection.CreateAnomalySubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateAnomalySubscription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateAnomalySubscription` | `xAmzTargetCreateAnomalySubscriptionSchema` | `src/models/xamz-target-create-anomaly-subscription.ts` |

### getAnomalies

- **Signature**: `getAnomalies(request: AnomalyDetection.GetAnomaliesRequestParams, options?: RequestOptions): ApiPromise<undefined, AnomalyDetection.GetAnomaliesError>`
- **Wire**: `POST /#GetAnomalies`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalyDetection.GetAnomaliesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyDetection.GetAnomaliesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAnomalies` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAnomalies` | `xAmzTargetGetAnomaliesSchema` | `src/models/xamz-target-get-anomalies.ts` |

