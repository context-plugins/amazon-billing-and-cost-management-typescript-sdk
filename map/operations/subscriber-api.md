<!-- Generated file — do not edit; regenerated with the SDK. -->

# SubscriberApi — operations

Accessor: `client.subscriberApi` · Source: `src/resources/subscriber-api.ts` · 4 operations · Request and error types: namespace `SubscriberApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSubscriber

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSubscriber(request: SubscriberApi.CreateSubscriberRequestParams, options?: RequestOptions): ApiPromise<undefined, SubscriberApi.CreateSubscriberError>`
- **Wire**: `POST /#CreateSubscriber`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `SubscriberApi.CreateSubscriberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error405"` [405] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriberApi.CreateSubscriberRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceSubscriberApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceSubscriberApi` | `xAmzTargetAwsCostExplorerServiceSubscriberApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-subscriber-api.ts` |

### deleteSubscriber

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSubscriber(request: SubscriberApi.DeleteSubscriberRequestParams, options?: RequestOptions): ApiPromise<undefined, SubscriberApi.DeleteSubscriberError>`
- **Wire**: `POST /#DeleteSubscriber`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `SubscriberApi.DeleteSubscriberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriberApi.DeleteSubscriberRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteSubscriber` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteSubscriber` | `xAmzTargetDeleteSubscriberSchema` | `src/models/xamz-target-delete-subscriber.ts` |

### describeSubscribersForNotification

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSubscribersForNotification(request: SubscriberApi.DescribeSubscribersForNotificationRequestParams, options?: RequestOptions): ApiPromise<undefined, SubscriberApi.DescribeSubscribersForNotificationError>`
- **Wire**: `POST /#DescribeSubscribersForNotification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `SubscriberApi.DescribeSubscribersForNotificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriberApi.DescribeSubscribersForNotificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSubscribersForNotification` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSubscribersForNotification` | `xAmzTargetDescribeSubscribersForNotificationSchema` | `src/models/xamz-target-describe-subscribers-for-notification.ts` |

### updateSubscriber

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateSubscriber(request: SubscriberApi.UpdateSubscriberRequestParams, options?: RequestOptions): ApiPromise<undefined, SubscriberApi.UpdateSubscriberError>`
- **Wire**: `POST /#UpdateSubscriber`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `SubscriberApi.UpdateSubscriberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SubscriberApi.UpdateSubscriberRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateSubscriber` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateSubscriber` | `xAmzTargetUpdateSubscriberSchema` | `src/models/xamz-target-update-subscriber.ts` |

