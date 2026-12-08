<!-- Generated file — do not edit; regenerated with the SDK. -->

# Forecasting — operations

Accessor: `client.forecasting` · Source: `src/resources/forecasting.ts` · 2 operations · Request and error types: namespace `Forecasting`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCostForecast

- **Signature**: `getCostForecast(request: Forecasting.GetCostForecastRequestParams, options?: RequestOptions): ApiPromise<undefined, Forecasting.GetCostForecastError>`
- **Wire**: `POST /#GetCostForecast`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Forecasting.GetCostForecastError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Forecasting.GetCostForecastRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceForecastingApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceForecastingApi` | `xAmzTargetAwsCostExplorerServiceForecastingApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-forecasting-api.ts` |

### getUsageForecast

- **Signature**: `getUsageForecast(request: Forecasting.GetUsageForecastRequestParams, options?: RequestOptions): ApiPromise<undefined, Forecasting.GetUsageForecastError>`
- **Wire**: `POST /#GetUsageForecast`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Forecasting.GetUsageForecastError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Forecasting.GetUsageForecastRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetUsageForecast` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetUsageForecast` | `xAmzTargetGetUsageForecastSchema` | `src/models/xamz-target-get-usage-forecast.ts` |

