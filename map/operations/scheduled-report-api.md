<!-- Generated file — do not edit; regenerated with the SDK. -->

# ScheduledReportApi — operations

Accessor: `client.scheduledReportApi` · Source: `src/resources/scheduled-report-api.ts` · 6 operations · Request and error types: namespace `ScheduledReportApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createScheduledReport

- **Server**: `defaultAwsCostExplorerServiceDashboardApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createScheduledReport(request: ScheduledReportApi.CreateScheduledReportRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledReportApi.CreateScheduledReportError>`
- **Wire**: `POST /#CreateScheduledReport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ScheduledReportApi.CreateScheduledReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledReportApi.CreateScheduledReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceScheduledReportApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceScheduledReportApi` | `xAmzTargetAwsCostExplorerServiceScheduledReportApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-scheduled-report-api.ts` |

### deleteScheduledReport

- **Server**: `defaultAwsCostExplorerServiceDashboardApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteScheduledReport(request: ScheduledReportApi.DeleteScheduledReportRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledReportApi.DeleteScheduledReportError>`
- **Wire**: `POST /#DeleteScheduledReport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ScheduledReportApi.DeleteScheduledReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledReportApi.DeleteScheduledReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteScheduledReport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteScheduledReport` | `xAmzTargetDeleteScheduledReportSchema` | `src/models/xamz-target-delete-scheduled-report.ts` |

### executeScheduledReport

- **Server**: `defaultAwsCostExplorerServiceDashboardApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `executeScheduledReport(request: ScheduledReportApi.ExecuteScheduledReportRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledReportApi.ExecuteScheduledReportError>`
- **Wire**: `POST /#ExecuteScheduledReport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ScheduledReportApi.ExecuteScheduledReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledReportApi.ExecuteScheduledReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExecuteScheduledReport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExecuteScheduledReport` | `xAmzTargetExecuteScheduledReportSchema` | `src/models/xamz-target-execute-scheduled-report.ts` |

### getScheduledReport

- **Server**: `defaultAwsCostExplorerServiceDashboardApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getScheduledReport(request: ScheduledReportApi.GetScheduledReportRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledReportApi.GetScheduledReportError>`
- **Wire**: `POST /#GetScheduledReport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ScheduledReportApi.GetScheduledReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledReportApi.GetScheduledReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetScheduledReport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetScheduledReport` | `xAmzTargetGetScheduledReportSchema` | `src/models/xamz-target-get-scheduled-report.ts` |

### listScheduledReports

- **Server**: `defaultAwsCostExplorerServiceDashboardApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listScheduledReports(request: ScheduledReportApi.ListScheduledReportsRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledReportApi.ListScheduledReportsError>`
- **Wire**: `POST /#ListScheduledReports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ScheduledReportApi.ListScheduledReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledReportApi.ListScheduledReportsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListScheduledReports` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListScheduledReports` | `xAmzTargetListScheduledReportsSchema` | `src/models/xamz-target-list-scheduled-reports.ts` |

### updateScheduledReport

- **Server**: `defaultAwsCostExplorerServiceDashboardApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateScheduledReport(request: ScheduledReportApi.UpdateScheduledReportRequestParams, options?: RequestOptions): ApiPromise<undefined, ScheduledReportApi.UpdateScheduledReportError>`
- **Wire**: `POST /#UpdateScheduledReport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ScheduledReportApi.UpdateScheduledReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ScheduledReportApi.UpdateScheduledReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateScheduledReport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateScheduledReport` | `xAmzTargetUpdateScheduledReportSchema` | `src/models/xamz-target-update-scheduled-report.ts` |

