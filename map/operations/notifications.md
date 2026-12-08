<!-- Generated file — do not edit; regenerated with the SDK. -->

# Notifications — operations

Accessor: `client.notifications` · Source: `src/resources/notifications.ts` · 4 operations · Request and error types: namespace `Notifications`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createNotification

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createNotification(request: Notifications.CreateNotificationRequestParams, options?: RequestOptions): ApiPromise<undefined, Notifications.CreateNotificationError>`
- **Wire**: `POST /#CreateNotification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Notifications.CreateNotificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error405"` [405] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notifications.CreateNotificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceNotificationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceNotificationsApi` | `xAmzTargetAwsCostExplorerServiceNotificationsApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-notifications-api.ts` |

### deleteNotification

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteNotification(request: Notifications.DeleteNotificationRequestParams, options?: RequestOptions): ApiPromise<undefined, Notifications.DeleteNotificationError>`
- **Wire**: `POST /#DeleteNotification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Notifications.DeleteNotificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notifications.DeleteNotificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteNotification` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteNotification` | `xAmzTargetDeleteNotificationSchema` | `src/models/xamz-target-delete-notification.ts` |

### describeNotificationsForBudget

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeNotificationsForBudget(request: Notifications.DescribeNotificationsForBudgetRequestParams, options?: RequestOptions): ApiPromise<undefined, Notifications.DescribeNotificationsForBudgetError>`
- **Wire**: `POST /#DescribeNotificationsForBudget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Notifications.DescribeNotificationsForBudgetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notifications.DescribeNotificationsForBudgetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeNotificationsForBudget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeNotificationsForBudget` | `xAmzTargetDescribeNotificationsForBudgetSchema` | `src/models/xamz-target-describe-notifications-for-budget.ts` |

### updateNotification

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateNotification(request: Notifications.UpdateNotificationRequestParams, options?: RequestOptions): ApiPromise<undefined, Notifications.UpdateNotificationError>`
- **Wire**: `POST /#UpdateNotification`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Notifications.UpdateNotificationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notifications.UpdateNotificationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateNotification` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateNotification` | `xAmzTargetUpdateNotificationSchema` | `src/models/xamz-target-update-notification.ts` |

