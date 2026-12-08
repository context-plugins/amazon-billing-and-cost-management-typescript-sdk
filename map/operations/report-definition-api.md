<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReportDefinitionApi — operations

Accessor: `client.reportDefinitionApi` · Source: `src/resources/report-definition-api.ts` · 4 operations · Request and error types: namespace `ReportDefinitionApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteReportDefinition

- **Server**: `defaultAwsCostExplorerServiceReportDefinitionApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteReportDefinition(request: ReportDefinitionApi.DeleteReportDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, ReportDefinitionApi.DeleteReportDefinitionError>`
- **Wire**: `POST /#DeleteReportDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ReportDefinitionApi.DeleteReportDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReportDefinitionApi.DeleteReportDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceReportDefinitionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceReportDefinitionApi` | `xAmzTargetAwsCostExplorerServiceReportDefinitionApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-report-definition-api.ts` |

### describeReportDefinitions

- **Server**: `defaultAwsCostExplorerServiceReportDefinitionApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeReportDefinitions(request: ReportDefinitionApi.DescribeReportDefinitionsRequestParams, options?: RequestOptions): ApiPromise<undefined, ReportDefinitionApi.DescribeReportDefinitionsError>`
- **Wire**: `POST /#DescribeReportDefinitions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ReportDefinitionApi.DescribeReportDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReportDefinitionApi.DescribeReportDefinitionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReportDefinitions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReportDefinitions` | `xAmzTargetDescribeReportDefinitionsSchema` | `src/models/xamz-target-describe-report-definitions.ts` |

### modifyReportDefinition

- **Server**: `defaultAwsCostExplorerServiceReportDefinitionApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `modifyReportDefinition(request: ReportDefinitionApi.ModifyReportDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, ReportDefinitionApi.ModifyReportDefinitionError>`
- **Wire**: `POST /#ModifyReportDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ReportDefinitionApi.ModifyReportDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReportDefinitionApi.ModifyReportDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyReportDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyReportDefinition` | `xAmzTargetModifyReportDefinitionSchema` | `src/models/xamz-target-modify-report-definition.ts` |

### putReportDefinition

- **Server**: `defaultAwsCostExplorerServiceReportDefinitionApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putReportDefinition(request: ReportDefinitionApi.PutReportDefinitionRequestParams, options?: RequestOptions): ApiPromise<undefined, ReportDefinitionApi.PutReportDefinitionError>`
- **Wire**: `POST /#PutReportDefinition`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `ReportDefinitionApi.PutReportDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReportDefinitionApi.PutReportDefinitionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutReportDefinition` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutReportDefinition` | `xAmzTargetPutReportDefinitionSchema` | `src/models/xamz-target-put-report-definition.ts` |

