<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tags — operations

Accessor: `client.tags` · Source: `src/resources/tags.ts` · 6 operations · Request and error types: namespace `Tags`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getTags

- **Signature**: `getTags(request: Tags.GetTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Tags.GetTagsError>`
- **Wire**: `POST /#GetTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Tags.GetTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.GetTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceTagsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceTagsApi` | `xAmzTargetAwsCostExplorerServiceTagsApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-tags-api.ts` |

### listCostAllocationTags

- **Signature**: `listCostAllocationTags(request: Tags.ListCostAllocationTagsRequestParams, options?: RequestOptions): ApiPromise<undefined, Tags.ListCostAllocationTagsError>`
- **Wire**: `POST /#ListCostAllocationTags`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Tags.ListCostAllocationTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListCostAllocationTagsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCostAllocationTags` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCostAllocationTags` | `xAmzTargetListCostAllocationTagsSchema` | `src/models/xamz-target-list-cost-allocation-tags.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: Tags.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Tags.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Tags.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### listTagsForResourceAwsCostExplorerServiceTagsApi

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTagsForResourceAwsCostExplorerServiceTagsApi(request: Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiRequest, options?: RequestOptions): ApiPromise<BillingconductorListTagsForResourceResponse, Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiError>`
- **Wire**: `GET /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BillingconductorListTagsForResourceResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BillingconductorListTagsForResourceResponse` | `billingconductorListTagsForResourceResponseSchema` | `src/models/billingconductor-list-tags-for-resource-response.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### tagResource2

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource2(request: Tags.TagResource2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.TagResource2Error>`
- **Wire**: `POST /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Tags.TagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.TagResource2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `body` | `body` | — | `TagsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagsRequest` | `tagsRequestSchema` | `src/models/tags-request.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### untagResource2

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource2(request: Tags.UntagResource2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tags.UntagResource2Error>`
- **Wire**: `DELETE /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Tags.UntagResource2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tags.UntagResource2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceArn` | `path` | `ResourceArn` | `string` | yes |
| `tagKeys` | `query` | — | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

