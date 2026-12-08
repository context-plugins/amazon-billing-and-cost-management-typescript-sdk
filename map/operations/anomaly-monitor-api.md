<!-- Generated file — do not edit; regenerated with the SDK. -->

# AnomalyMonitorApi — operations

Accessor: `client.anomalyMonitorApi` · Source: `src/resources/anomaly-monitor-api.ts` · 4 operations · Request and error types: namespace `AnomalyMonitorApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAnomalyMonitor2

- **Signature**: `createAnomalyMonitor2(request: AnomalyMonitorApi.CreateAnomalyMonitor2Request, options?: RequestOptions): ApiPromise<undefined, AnomalyMonitorApi.CreateAnomalyMonitor2Error>`
- **Wire**: `POST /#CreateAnomalyMonitor`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalyMonitorApi.CreateAnomalyMonitor2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyMonitorApi.CreateAnomalyMonitor2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteAnomalyMonitor

- **Signature**: `deleteAnomalyMonitor(request: AnomalyMonitorApi.DeleteAnomalyMonitorRequestParams, options?: RequestOptions): ApiPromise<undefined, AnomalyMonitorApi.DeleteAnomalyMonitorError>`
- **Wire**: `POST /#DeleteAnomalyMonitor`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalyMonitorApi.DeleteAnomalyMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyMonitorApi.DeleteAnomalyMonitorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAnomalyMonitor` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAnomalyMonitor` | `xAmzTargetDeleteAnomalyMonitorSchema` | `src/models/xamz-target-delete-anomaly-monitor.ts` |

### getAnomalyMonitors

- **Signature**: `getAnomalyMonitors(request: AnomalyMonitorApi.GetAnomalyMonitorsRequestParams, options?: RequestOptions): ApiPromise<undefined, AnomalyMonitorApi.GetAnomalyMonitorsError>`
- **Wire**: `POST /#GetAnomalyMonitors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalyMonitorApi.GetAnomalyMonitorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyMonitorApi.GetAnomalyMonitorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAnomalyMonitors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAnomalyMonitors` | `xAmzTargetGetAnomalyMonitorsSchema` | `src/models/xamz-target-get-anomaly-monitors.ts` |

### updateAnomalyMonitor

- **Signature**: `updateAnomalyMonitor(request: AnomalyMonitorApi.UpdateAnomalyMonitorRequestParams, options?: RequestOptions): ApiPromise<undefined, AnomalyMonitorApi.UpdateAnomalyMonitorError>`
- **Wire**: `POST /#UpdateAnomalyMonitor`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `AnomalyMonitorApi.UpdateAnomalyMonitorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AnomalyMonitorApi.UpdateAnomalyMonitorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAnomalyMonitor` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAnomalyMonitor` | `xAmzTargetUpdateAnomalyMonitorSchema` | `src/models/xamz-target-update-anomaly-monitor.ts` |

