# Reference

> Source: [AmazonBillingAndCostManagementClient](src/client.ts)

## AnomalyDetection

> Source: [AnomalyDetection](src/resources/anomaly-detection.ts)

<details>
<summary><code>createAnomalyMonitor(request: AnomalyDetection.CreateAnomalyMonitorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyDetection.CreateAnomalyMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new cost anomaly detection monitor with the requested type and monitor specification.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyDetection.createAnomalyMonitor({
    xAmzTarget: XAmzTarget.AwsInsightsIndexServiceCreateAnomalyMonitor,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyDetection.CreateAnomalyMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyDetection
  .createAnomalyMonitor({ xAmzTarget: XAmzTarget.AwsInsightsIndexServiceCreateAnomalyMonitor })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyDetection.createAnomalyMonitor(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyDetection.CreateAnomalyMonitorError](src/resources/anomaly-detection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyDetection.createAnomalyMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyDetection.CreateAnomalyMonitorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAnomalySubscription(request: AnomalyDetection.CreateAnomalySubscriptionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyDetection.CreateAnomalySubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an alert subscription to a cost anomaly detection monitor. You can use each subscription to define subscribers with email or SNS notifications. Email subscribers can set an absolute or percentage threshold and a time frequency for receiving notifications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyDetection.createAnomalySubscription({
    xAmzTarget: XAmzTargetCreateAnomalySubscription.AwsInsightsIndexServiceCreateAnomalySubscription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyDetection.CreateAnomalySubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyDetection
  .createAnomalySubscription({
    xAmzTarget: XAmzTargetCreateAnomalySubscription.AwsInsightsIndexServiceCreateAnomalySubscription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateAnomalySubscription](src/models/xamz-target-create-anomaly-subscription.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyDetection.createAnomalySubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyDetection.CreateAnomalySubscriptionError](src/resources/anomaly-detection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyDetection.createAnomalySubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyDetection.CreateAnomalySubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnomalies(request: AnomalyDetection.GetAnomaliesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyDetection.GetAnomaliesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all of the cost anomalies detected on your account during the time period that's specified by the DateInterval object. Anomalies are available for up to 90 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyDetection.getAnomalies({
    xAmzTarget: XAmzTargetGetAnomalies.AwsInsightsIndexServiceGetAnomalies,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyDetection.GetAnomaliesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyDetection
  .getAnomalies({ xAmzTarget: XAmzTargetGetAnomalies.AwsInsightsIndexServiceGetAnomalies })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAnomalies](src/models/xamz-target-get-anomalies.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyDetection.getAnomalies(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyDetection.GetAnomaliesError](src/resources/anomaly-detection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyDetection.getAnomalies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyDetection.GetAnomaliesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AnomalyMonitorApi

> Source: [AnomalyMonitorApi](src/resources/anomaly-monitor-api.ts)

<details>
<summary><code>createAnomalyMonitor2(request: AnomalyMonitorApi.CreateAnomalyMonitor2Request, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyMonitorApi.CreateAnomalyMonitor2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new cost anomaly detection monitor with the requested type and monitor specification.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyMonitorApi.createAnomalyMonitor2({
    xAmzTarget: XAmzTarget.AwsInsightsIndexServiceCreateAnomalyMonitor,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyMonitorApi.CreateAnomalyMonitor2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyMonitorApi
  .createAnomalyMonitor2({ xAmzTarget: XAmzTarget.AwsInsightsIndexServiceCreateAnomalyMonitor })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyMonitorApi.createAnomalyMonitor2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyMonitorApi.CreateAnomalyMonitor2Error](src/resources/anomaly-monitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyMonitorApi.createAnomalyMonitor2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyMonitorApi.CreateAnomalyMonitor2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnomalyMonitor(request: AnomalyMonitorApi.DeleteAnomalyMonitorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyMonitorApi.DeleteAnomalyMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a cost anomaly monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyMonitorApi.deleteAnomalyMonitor({
    xAmzTarget: XAmzTargetDeleteAnomalyMonitor.AwsInsightsIndexServiceDeleteAnomalyMonitor,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyMonitorApi.DeleteAnomalyMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyMonitorApi
  .deleteAnomalyMonitor({
    xAmzTarget: XAmzTargetDeleteAnomalyMonitor.AwsInsightsIndexServiceDeleteAnomalyMonitor,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAnomalyMonitor](src/models/xamz-target-delete-anomaly-monitor.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyMonitorApi.deleteAnomalyMonitor(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyMonitorApi.DeleteAnomalyMonitorError](src/resources/anomaly-monitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyMonitorApi.deleteAnomalyMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyMonitorApi.DeleteAnomalyMonitorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnomalyMonitors(request: AnomalyMonitorApi.GetAnomalyMonitorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyMonitorApi.GetAnomalyMonitorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the cost anomaly monitor definitions for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyMonitorApi.getAnomalyMonitors({
    xAmzTarget: XAmzTargetGetAnomalyMonitors.AwsInsightsIndexServiceGetAnomalyMonitors,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyMonitorApi.GetAnomalyMonitorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyMonitorApi
  .getAnomalyMonitors({ xAmzTarget: XAmzTargetGetAnomalyMonitors.AwsInsightsIndexServiceGetAnomalyMonitors })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAnomalyMonitors](src/models/xamz-target-get-anomaly-monitors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyMonitorApi.getAnomalyMonitors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyMonitorApi.GetAnomalyMonitorsError](src/resources/anomaly-monitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyMonitorApi.getAnomalyMonitors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyMonitorApi.GetAnomalyMonitorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnomalyMonitor(request: AnomalyMonitorApi.UpdateAnomalyMonitorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AnomalyMonitorApi.UpdateAnomalyMonitorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing cost anomaly monitor. The changes made are applied going forward, and doesn't change anomalies detected in the past.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalyMonitorApi.updateAnomalyMonitor({
    xAmzTarget: XAmzTargetUpdateAnomalyMonitor.AwsInsightsIndexServiceUpdateAnomalyMonitor,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalyMonitorApi.UpdateAnomalyMonitorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalyMonitorApi
  .updateAnomalyMonitor({
    xAmzTarget: XAmzTargetUpdateAnomalyMonitor.AwsInsightsIndexServiceUpdateAnomalyMonitor,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAnomalyMonitor](src/models/xamz-target-update-anomaly-monitor.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalyMonitorApi.updateAnomalyMonitor(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalyMonitorApi.UpdateAnomalyMonitorError](src/resources/anomaly-monitor-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalyMonitorApi.updateAnomalyMonitor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalyMonitorApi.UpdateAnomalyMonitorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AnomalySubscriptionApi

> Source: [AnomalySubscriptionApi](src/resources/anomaly-subscription-api.ts)

<details>
<summary><code>createAnomalySubscription2(request: AnomalySubscriptionApi.CreateAnomalySubscription2Request, options?: RequestOptions): ApiPromise&lt;undefined, AnomalySubscriptionApi.CreateAnomalySubscription2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an alert subscription to a cost anomaly detection monitor. You can use each subscription to define subscribers with email or SNS notifications. Email subscribers can set an absolute or percentage threshold and a time frequency for receiving notifications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalySubscriptionApi.createAnomalySubscription2({
    xAmzTarget: XAmzTargetCreateAnomalySubscription.AwsInsightsIndexServiceCreateAnomalySubscription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalySubscriptionApi.CreateAnomalySubscription2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalySubscriptionApi
  .createAnomalySubscription2({
    xAmzTarget: XAmzTargetCreateAnomalySubscription.AwsInsightsIndexServiceCreateAnomalySubscription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateAnomalySubscription](src/models/xamz-target-create-anomaly-subscription.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalySubscriptionApi.createAnomalySubscription2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalySubscriptionApi.CreateAnomalySubscription2Error](src/resources/anomaly-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalySubscriptionApi.createAnomalySubscription2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalySubscriptionApi.CreateAnomalySubscription2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAnomalySubscription(request: AnomalySubscriptionApi.DeleteAnomalySubscriptionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AnomalySubscriptionApi.DeleteAnomalySubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a cost anomaly subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalySubscriptionApi.deleteAnomalySubscription({
    xAmzTarget: XAmzTargetDeleteAnomalySubscription.AwsInsightsIndexServiceDeleteAnomalySubscription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalySubscriptionApi.DeleteAnomalySubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalySubscriptionApi
  .deleteAnomalySubscription({
    xAmzTarget: XAmzTargetDeleteAnomalySubscription.AwsInsightsIndexServiceDeleteAnomalySubscription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAnomalySubscription](src/models/xamz-target-delete-anomaly-subscription.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalySubscriptionApi.deleteAnomalySubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalySubscriptionApi.DeleteAnomalySubscriptionError](src/resources/anomaly-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalySubscriptionApi.deleteAnomalySubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalySubscriptionApi.DeleteAnomalySubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAnomalySubscriptions(request: AnomalySubscriptionApi.GetAnomalySubscriptionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AnomalySubscriptionApi.GetAnomalySubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the cost anomaly subscription objects for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalySubscriptionApi.getAnomalySubscriptions({
    xAmzTarget: XAmzTargetGetAnomalySubscriptions.AwsInsightsIndexServiceGetAnomalySubscriptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalySubscriptionApi.GetAnomalySubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalySubscriptionApi
  .getAnomalySubscriptions({
    xAmzTarget: XAmzTargetGetAnomalySubscriptions.AwsInsightsIndexServiceGetAnomalySubscriptions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAnomalySubscriptions](src/models/xamz-target-get-anomaly-subscriptions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalySubscriptionApi.getAnomalySubscriptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalySubscriptionApi.GetAnomalySubscriptionsError](src/resources/anomaly-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalySubscriptionApi.getAnomalySubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalySubscriptionApi.GetAnomalySubscriptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAnomalySubscription(request: AnomalySubscriptionApi.UpdateAnomalySubscriptionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AnomalySubscriptionApi.UpdateAnomalySubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing cost anomaly subscription. Specify the fields that you want to update. Omitted fields are unchanged. The JSON below describes the generic construct for each type. See Request Parameters for possible values as they apply to AnomalySubscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.anomalySubscriptionApi.updateAnomalySubscription({
    xAmzTarget: XAmzTargetUpdateAnomalySubscription.AwsInsightsIndexServiceUpdateAnomalySubscription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AnomalySubscriptionApi.UpdateAnomalySubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.anomalySubscriptionApi
  .updateAnomalySubscription({
    xAmzTarget: XAmzTargetUpdateAnomalySubscription.AwsInsightsIndexServiceUpdateAnomalySubscription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAnomalySubscription](src/models/xamz-target-update-anomaly-subscription.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.anomalySubscriptionApi.updateAnomalySubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AnomalySubscriptionApi.UpdateAnomalySubscriptionError](src/resources/anomaly-subscription-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.anomalySubscriptionApi.updateAnomalySubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AnomalySubscriptionApi.UpdateAnomalySubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BillEstimate

> Source: [BillEstimate](src/resources/bill-estimate.ts)

<details>
<summary><code>createBillEstimate(request: BillEstimate.CreateBillEstimateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillEstimate.CreateBillEstimateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a Bill estimate from a Bill scenario. In the Bill scenario you can model usage addition, usage changes, and usage removal. You can also model commitment addition and commitment removal. After all changes in a Bill scenario is made satisfactorily, you can call this API with a Bill scenario ID to generate the Bill estimate. Bill estimate calculates the pre-tax cost for your consolidated billing family, incorporating all modeled usage and commitments alongside existing usage and commitments from your most recent completed anniversary bill, with any applicable discounts applied.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billEstimate.createBillEstimate({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillEstimateApi.AwsbcmPricingCalculatorCreateBillEstimate,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillEstimate.CreateBillEstimateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billEstimate
  .createBillEstimate({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillEstimateApi.AwsbcmPricingCalculatorCreateBillEstimate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceBillEstimateApi](src/models/xamz-target-aws-cost-explorer-service-bill-estimate-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billEstimate.createBillEstimate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillEstimate.CreateBillEstimateError](src/resources/bill-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billEstimate.createBillEstimate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillEstimate.CreateBillEstimateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBillEstimate(request: BillEstimate.DeleteBillEstimateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillEstimate.DeleteBillEstimateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing bill estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billEstimate.deleteBillEstimate({
    xAmzTarget: XAmzTargetDeleteBillEstimate.AwsbcmPricingCalculatorDeleteBillEstimate,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillEstimate.DeleteBillEstimateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billEstimate
  .deleteBillEstimate({ xAmzTarget: XAmzTargetDeleteBillEstimate.AwsbcmPricingCalculatorDeleteBillEstimate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBillEstimate](src/models/xamz-target-delete-bill-estimate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billEstimate.deleteBillEstimate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillEstimate.DeleteBillEstimateError](src/resources/bill-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billEstimate.deleteBillEstimate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillEstimate.DeleteBillEstimateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBillEstimate(request: BillEstimate.GetBillEstimateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillEstimate.GetBillEstimateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details of a specific bill estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billEstimate.getBillEstimate({
    xAmzTarget: XAmzTargetGetBillEstimate.AwsbcmPricingCalculatorGetBillEstimate,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillEstimate.GetBillEstimateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billEstimate
  .getBillEstimate({ xAmzTarget: XAmzTargetGetBillEstimate.AwsbcmPricingCalculatorGetBillEstimate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBillEstimate](src/models/xamz-target-get-bill-estimate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billEstimate.getBillEstimate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillEstimate.GetBillEstimateError](src/resources/bill-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billEstimate.getBillEstimate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillEstimate.GetBillEstimateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillEstimates(request: BillEstimate.ListBillEstimatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillEstimate.ListBillEstimatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all bill estimates for the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billEstimate.listBillEstimates({
    xAmzTarget: XAmzTargetListBillEstimates.AwsbcmPricingCalculatorListBillEstimates,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillEstimate.ListBillEstimatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billEstimate
  .listBillEstimates({ xAmzTarget: XAmzTargetListBillEstimates.AwsbcmPricingCalculatorListBillEstimates })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillEstimates](src/models/xamz-target-list-bill-estimates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billEstimate.listBillEstimates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillEstimate.ListBillEstimatesError](src/resources/bill-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billEstimate.listBillEstimates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillEstimate.ListBillEstimatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBillEstimate(request: BillEstimate.UpdateBillEstimateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillEstimate.UpdateBillEstimateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing bill estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billEstimate.updateBillEstimate({
    xAmzTarget: XAmzTargetUpdateBillEstimate.AwsbcmPricingCalculatorUpdateBillEstimate,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillEstimate.UpdateBillEstimateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billEstimate
  .updateBillEstimate({ xAmzTarget: XAmzTargetUpdateBillEstimate.AwsbcmPricingCalculatorUpdateBillEstimate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateBillEstimate](src/models/xamz-target-update-bill-estimate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billEstimate.updateBillEstimate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillEstimate.UpdateBillEstimateError](src/resources/bill-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billEstimate.updateBillEstimate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillEstimate.UpdateBillEstimateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BillScenario

> Source: [BillScenario](src/resources/bill-scenario.ts)

<details>
<summary><code>createBillScenario(request: BillScenario.CreateBillScenarioRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenario.CreateBillScenarioError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new bill scenario to model potential changes to Amazon Web Services usage and costs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenario.createBillScenario({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillScenarioApi.AwsbcmPricingCalculatorCreateBillScenario,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenario.CreateBillScenarioError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenario
  .createBillScenario({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillScenarioApi.AwsbcmPricingCalculatorCreateBillScenario,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceBillScenarioApi](src/models/xamz-target-aws-cost-explorer-service-bill-scenario-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenario.createBillScenario(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenario.CreateBillScenarioError](src/resources/bill-scenario.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenario.createBillScenario(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenario.CreateBillScenarioError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBillScenario(request: BillScenario.DeleteBillScenarioRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenario.DeleteBillScenarioError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing bill scenario.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenario.deleteBillScenario({
    xAmzTarget: XAmzTargetDeleteBillScenario.AwsbcmPricingCalculatorDeleteBillScenario,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenario.DeleteBillScenarioError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenario
  .deleteBillScenario({ xAmzTarget: XAmzTargetDeleteBillScenario.AwsbcmPricingCalculatorDeleteBillScenario })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBillScenario](src/models/xamz-target-delete-bill-scenario.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenario.deleteBillScenario(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenario.DeleteBillScenarioError](src/resources/bill-scenario.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenario.deleteBillScenario(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenario.DeleteBillScenarioError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBillScenario(request: BillScenario.GetBillScenarioRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenario.GetBillScenarioError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details of a specific bill scenario.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenario.getBillScenario({
    xAmzTarget: XAmzTargetGetBillScenario.AwsbcmPricingCalculatorGetBillScenario,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenario.GetBillScenarioError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenario
  .getBillScenario({ xAmzTarget: XAmzTargetGetBillScenario.AwsbcmPricingCalculatorGetBillScenario })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBillScenario](src/models/xamz-target-get-bill-scenario.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenario.getBillScenario(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenario.GetBillScenarioError](src/resources/bill-scenario.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenario.getBillScenario(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenario.GetBillScenarioError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillScenarios(request: BillScenario.ListBillScenariosRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenario.ListBillScenariosError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all bill scenarios for the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenario.listBillScenarios({
    xAmzTarget: XAmzTargetListBillScenarios.AwsbcmPricingCalculatorListBillScenarios,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenario.ListBillScenariosError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenario
  .listBillScenarios({ xAmzTarget: XAmzTargetListBillScenarios.AwsbcmPricingCalculatorListBillScenarios })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillScenarios](src/models/xamz-target-list-bill-scenarios.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenario.listBillScenarios(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenario.ListBillScenariosError](src/resources/bill-scenario.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenario.listBillScenarios(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenario.ListBillScenariosError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBillScenario(request: BillScenario.UpdateBillScenarioRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenario.UpdateBillScenarioError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing bill scenario.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenario.updateBillScenario({
    xAmzTarget: XAmzTargetUpdateBillScenario.AwsbcmPricingCalculatorUpdateBillScenario,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenario.UpdateBillScenarioError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenario
  .updateBillScenario({ xAmzTarget: XAmzTargetUpdateBillScenario.AwsbcmPricingCalculatorUpdateBillScenario })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateBillScenario](src/models/xamz-target-update-bill-scenario.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenario.updateBillScenario(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenario.UpdateBillScenarioError](src/resources/bill-scenario.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenario.updateBillScenario(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenario.UpdateBillScenarioError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BillScenarioCommitmentModification

> Source: [BillScenarioCommitmentModification](src/resources/bill-scenario-commitment-modification.ts)

<details>
<summary><code>batchCreateBillScenarioCommitmentModification(request: BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create Compute Savings Plans, EC2 Instance Savings Plans, or EC2 Reserved Instances commitments that you want to model in a Bill Scenario. The BatchCreateBillScenarioCommitmentModification operation doesn't have its own IAM permission. To authorize this operation for Amazon Web Services principals, include the permission bcm-pricing-calculator:CreateBillScenarioCommitmentModification in your policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenarioCommitmentModification.batchCreateBillScenarioCommitmentModification({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi.AwsbcmPricingCalculatorBatchCreateBillScenarioCommitmentModification,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenarioCommitmentModification
  .batchCreateBillScenarioCommitmentModification({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi.AwsbcmPricingCalculatorBatchCreateBillScenarioCommitmentModification,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi](src/models/xamz-target-aws-cost-explorer-service-bill-scenario-commitment-modification-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenarioCommitmentModification.batchCreateBillScenarioCommitmentModification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationApiError](src/resources/bill-scenario-commitment-modification.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenarioCommitmentModification.batchCreateBillScenarioCommitmentModification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenarioCommitmentModification.BatchCreateBillScenarioCommitmentModificationApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteBillScenarioCommitmentModification(request: BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete commitment that you have created in a Bill Scenario. You can only delete a commitment that you had added and cannot model deletion (or removal) of a existing commitment. If you want model deletion of an existing commitment, see the negate BillScenarioCommitmentModificationAction of BatchCreateBillScenarioCommitmentModification operation. The BatchDeleteBillScenarioCommitmentModification operation doesn't have its own IAM permission. To authorize this operation for Amazon Web Services principals, include the permission bcm-pricing-calculator:DeleteBillScenarioCommitmentModification in your policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenarioCommitmentModification.batchDeleteBillScenarioCommitmentModification({
    xAmzTarget:
      XAmzTargetBatchDeleteBillScenarioCommitmentModification.AwsbcmPricingCalculatorBatchDeleteBillScenarioCommitmentModification,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenarioCommitmentModification
  .batchDeleteBillScenarioCommitmentModification({
    xAmzTarget:
      XAmzTargetBatchDeleteBillScenarioCommitmentModification.AwsbcmPricingCalculatorBatchDeleteBillScenarioCommitmentModification,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchDeleteBillScenarioCommitmentModification](src/models/xamz-target-batch-delete-bill-scenario-commitment-modification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenarioCommitmentModification.batchDeleteBillScenarioCommitmentModification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationApiError](src/resources/bill-scenario-commitment-modification.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenarioCommitmentModification.batchDeleteBillScenarioCommitmentModification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenarioCommitmentModification.BatchDeleteBillScenarioCommitmentModificationApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchUpdateBillScenarioCommitmentModification(request: BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a newly added or existing commitment. You can update the commitment group based on a commitment ID and a Bill scenario ID. The BatchUpdateBillScenarioCommitmentModification operation doesn't have its own IAM permission. To authorize this operation for Amazon Web Services principals, include the permission bcm-pricing-calculator:UpdateBillScenarioCommitmentModification in your policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenarioCommitmentModification.batchUpdateBillScenarioCommitmentModification({
    xAmzTarget:
      XAmzTargetBatchUpdateBillScenarioCommitmentModification.AwsbcmPricingCalculatorBatchUpdateBillScenarioCommitmentModification,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenarioCommitmentModification
  .batchUpdateBillScenarioCommitmentModification({
    xAmzTarget:
      XAmzTargetBatchUpdateBillScenarioCommitmentModification.AwsbcmPricingCalculatorBatchUpdateBillScenarioCommitmentModification,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchUpdateBillScenarioCommitmentModification](src/models/xamz-target-batch-update-bill-scenario-commitment-modification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenarioCommitmentModification.batchUpdateBillScenarioCommitmentModification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationApiError](src/resources/bill-scenario-commitment-modification.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenarioCommitmentModification.batchUpdateBillScenarioCommitmentModification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenarioCommitmentModification.BatchUpdateBillScenarioCommitmentModificationApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillScenarioCommitmentModifications(request: BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the commitment modifications associated with a bill scenario.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenarioCommitmentModification.listBillScenarioCommitmentModifications({
    xAmzTarget:
      XAmzTargetListBillScenarioCommitmentModifications.AwsbcmPricingCalculatorListBillScenarioCommitmentModifications,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenarioCommitmentModification
  .listBillScenarioCommitmentModifications({
    xAmzTarget:
      XAmzTargetListBillScenarioCommitmentModifications.AwsbcmPricingCalculatorListBillScenarioCommitmentModifications,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillScenarioCommitmentModifications](src/models/xamz-target-list-bill-scenario-commitment-modifications.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenarioCommitmentModification.listBillScenarioCommitmentModifications(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsError](src/resources/bill-scenario-commitment-modification.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenarioCommitmentModification.listBillScenarioCommitmentModifications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenarioCommitmentModification.ListBillScenarioCommitmentModificationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BillScenarioUsageModification

> Source: [BillScenarioUsageModification](src/resources/bill-scenario-usage-modification.ts)

<details>
<summary><code>batchCreateBillScenarioUsageModification(request: BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create Amazon Web Services service usage that you want to model in a Bill Scenario. The BatchCreateBillScenarioUsageModification operation doesn't have its own IAM permission. To authorize this operation for Amazon Web Services principals, include the permission bcm-pricing-calculator:CreateBillScenarioUsageModification in your policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenarioUsageModification.batchCreateBillScenarioUsageModification({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi.AwsbcmPricingCalculatorBatchCreateBillScenarioUsageModification,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenarioUsageModification
  .batchCreateBillScenarioUsageModification({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi.AwsbcmPricingCalculatorBatchCreateBillScenarioUsageModification,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi](src/models/xamz-target-aws-cost-explorer-service-bill-scenario-usage-modification-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenarioUsageModification.batchCreateBillScenarioUsageModification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationApiError](src/resources/bill-scenario-usage-modification.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenarioUsageModification.batchCreateBillScenarioUsageModification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenarioUsageModification.BatchCreateBillScenarioUsageModificationApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteBillScenarioUsageModification(request: BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete usage that you have created in a Bill Scenario. You can only delete usage that you had added and cannot model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateBillScenarioUsageModification. The BatchDeleteBillScenarioUsageModification operation doesn't have its own IAM permission. To authorize this operation for Amazon Web Services principals, include the permission bcm-pricing-calculator:DeleteBillScenarioUsageModification in your policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenarioUsageModification.batchDeleteBillScenarioUsageModification({
    xAmzTarget:
      XAmzTargetBatchDeleteBillScenarioUsageModification.AwsbcmPricingCalculatorBatchDeleteBillScenarioUsageModification,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenarioUsageModification
  .batchDeleteBillScenarioUsageModification({
    xAmzTarget:
      XAmzTargetBatchDeleteBillScenarioUsageModification.AwsbcmPricingCalculatorBatchDeleteBillScenarioUsageModification,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchDeleteBillScenarioUsageModification](src/models/xamz-target-batch-delete-bill-scenario-usage-modification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenarioUsageModification.batchDeleteBillScenarioUsageModification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationApiError](src/resources/bill-scenario-usage-modification.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenarioUsageModification.batchDeleteBillScenarioUsageModification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenarioUsageModification.BatchDeleteBillScenarioUsageModificationApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchUpdateBillScenarioUsageModification(request: BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a newly added or existing usage lines. You can update the usage amounts, usage hour, and usage group based on a usage ID and a Bill scenario ID. The BatchUpdateBillScenarioUsageModification operation doesn't have its own IAM permission. To authorize this operation for Amazon Web Services principals, include the permission bcm-pricing-calculator:UpdateBillScenarioUsageModification in your policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenarioUsageModification.batchUpdateBillScenarioUsageModification({
    xAmzTarget:
      XAmzTargetBatchUpdateBillScenarioUsageModification.AwsbcmPricingCalculatorBatchUpdateBillScenarioUsageModification,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenarioUsageModification
  .batchUpdateBillScenarioUsageModification({
    xAmzTarget:
      XAmzTargetBatchUpdateBillScenarioUsageModification.AwsbcmPricingCalculatorBatchUpdateBillScenarioUsageModification,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchUpdateBillScenarioUsageModification](src/models/xamz-target-batch-update-bill-scenario-usage-modification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenarioUsageModification.batchUpdateBillScenarioUsageModification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationApiError](src/resources/bill-scenario-usage-modification.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenarioUsageModification.batchUpdateBillScenarioUsageModification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenarioUsageModification.BatchUpdateBillScenarioUsageModificationApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillScenarioUsageModifications(request: BillScenarioUsageModification.ListBillScenarioUsageModificationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillScenarioUsageModification.ListBillScenarioUsageModificationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the usage modifications associated with a bill scenario.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billScenarioUsageModification.listBillScenarioUsageModifications({
    xAmzTarget:
      XAmzTargetListBillScenarioUsageModifications.AwsbcmPricingCalculatorListBillScenarioUsageModifications,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillScenarioUsageModification.ListBillScenarioUsageModificationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billScenarioUsageModification
  .listBillScenarioUsageModifications({
    xAmzTarget:
      XAmzTargetListBillScenarioUsageModifications.AwsbcmPricingCalculatorListBillScenarioUsageModifications,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillScenarioUsageModifications](src/models/xamz-target-list-bill-scenario-usage-modifications.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billScenarioUsageModification.listBillScenarioUsageModifications(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillScenarioUsageModification.ListBillScenarioUsageModificationsError](src/resources/bill-scenario-usage-modification.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billScenarioUsageModification.listBillScenarioUsageModifications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillScenarioUsageModification.ListBillScenarioUsageModificationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BillingView

> Source: [BillingView](src/resources/billing-view.ts)

<details>
<summary><code>createBillingView(request: BillingView.CreateBillingViewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillingView.CreateBillingViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a billing view with the specified billing view attributes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billingView.createBillingView({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillingViewApi.AwsBillingCreateBillingView,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillingView.CreateBillingViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingView
  .createBillingView({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBillingViewApi.AwsBillingCreateBillingView,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceBillingViewApi](src/models/xamz-target-aws-cost-explorer-service-billing-view-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingView.createBillingView(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillingView.CreateBillingViewError](src/resources/billing-view.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingView.createBillingView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillingView.CreateBillingViewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBillingView(request: BillingView.DeleteBillingViewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillingView.DeleteBillingViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified billing view.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billingView.deleteBillingView({
    xAmzTarget: XAmzTargetDeleteBillingView.AwsBillingDeleteBillingView,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillingView.DeleteBillingViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingView
  .deleteBillingView({ xAmzTarget: XAmzTargetDeleteBillingView.AwsBillingDeleteBillingView })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBillingView](src/models/xamz-target-delete-billing-view.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingView.deleteBillingView(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillingView.DeleteBillingViewError](src/resources/billing-view.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingView.deleteBillingView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillingView.DeleteBillingViewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBillingView(request: BillingView.GetBillingViewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillingView.GetBillingViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the metadata associated to the specified billing view ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billingView.getBillingView({ xAmzTarget: XAmzTargetGetBillingView.AwsBillingGetBillingView });
} catch (err) {
  // TODO: Handle 'err' of type BillingView.GetBillingViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingView
  .getBillingView({ xAmzTarget: XAmzTargetGetBillingView.AwsBillingGetBillingView })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBillingView](src/models/xamz-target-get-billing-view.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingView.getBillingView(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillingView.GetBillingViewError](src/resources/billing-view.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingView.getBillingView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillingView.GetBillingViewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillingViews(request: BillingView.ListBillingViewsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillingView.ListBillingViewsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the billing views available for a given time period. Every Amazon Web Services account has a unique PRIMARY billing view that represents the billing data available by default. Accounts that use Billing Conductor also have BILLING_GROUP billing views representing pro forma costs associated with each created billing group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billingView.listBillingViews({
    xAmzTarget: XAmzTargetListBillingViews.AwsBillingListBillingViews,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillingView.ListBillingViewsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingView
  .listBillingViews({ xAmzTarget: XAmzTargetListBillingViews.AwsBillingListBillingViews })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillingViews](src/models/xamz-target-list-billing-views.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingView.listBillingViews(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillingView.ListBillingViewsError](src/resources/billing-view.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingView.listBillingViews(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillingView.ListBillingViewsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBillingView(request: BillingView.UpdateBillingViewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BillingView.UpdateBillingViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

An API to update the attributes of the billing view.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.billingView.updateBillingView({
    xAmzTarget: XAmzTargetUpdateBillingView.AwsBillingUpdateBillingView,
  });
} catch (err) {
  // TODO: Handle 'err' of type BillingView.UpdateBillingViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.billingView
  .updateBillingView({ xAmzTarget: XAmzTargetUpdateBillingView.AwsBillingUpdateBillingView })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateBillingView](src/models/xamz-target-update-billing-view.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.billingView.updateBillingView(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BillingView.UpdateBillingViewError](src/resources/billing-view.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.billingView.updateBillingView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BillingView.UpdateBillingViewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## BudgetActions

> Source: [BudgetActions](src/resources/budget-actions.ts)

<details>
<summary><code>createBudgetAction(request: BudgetActions.CreateBudgetActionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BudgetActions.CreateBudgetActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a budget action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgetActions.createBudgetAction({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBudgetActionsApi.AwsBudgetServiceGatewayCreateBudgetAction,
  });
} catch (err) {
  // TODO: Handle 'err' of type BudgetActions.CreateBudgetActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgetActions
  .createBudgetAction({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBudgetActionsApi.AwsBudgetServiceGatewayCreateBudgetAction,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceBudgetActionsApi](src/models/xamz-target-aws-cost-explorer-service-budget-actions-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgetActions.createBudgetAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BudgetActions.CreateBudgetActionError](src/resources/budget-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgetActions.createBudgetAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BudgetActions.CreateBudgetActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBudgetAction(request: BudgetActions.DeleteBudgetActionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BudgetActions.DeleteBudgetActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a budget action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgetActions.deleteBudgetAction({
    xAmzTarget: XAmzTargetDeleteBudgetAction.AwsBudgetServiceGatewayDeleteBudgetAction,
  });
} catch (err) {
  // TODO: Handle 'err' of type BudgetActions.DeleteBudgetActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgetActions
  .deleteBudgetAction({ xAmzTarget: XAmzTargetDeleteBudgetAction.AwsBudgetServiceGatewayDeleteBudgetAction })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBudgetAction](src/models/xamz-target-delete-budget-action.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgetActions.deleteBudgetAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BudgetActions.DeleteBudgetActionError](src/resources/budget-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgetActions.deleteBudgetAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BudgetActions.DeleteBudgetActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBudgetAction(request: BudgetActions.DescribeBudgetActionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BudgetActions.DescribeBudgetActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a budget action detail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgetActions.describeBudgetAction({
    xAmzTarget: XAmzTargetDescribeBudgetAction.AwsBudgetServiceGatewayDescribeBudgetAction,
  });
} catch (err) {
  // TODO: Handle 'err' of type BudgetActions.DescribeBudgetActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgetActions
  .describeBudgetAction({
    xAmzTarget: XAmzTargetDescribeBudgetAction.AwsBudgetServiceGatewayDescribeBudgetAction,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBudgetAction](src/models/xamz-target-describe-budget-action.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgetActions.describeBudgetAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BudgetActions.DescribeBudgetActionError](src/resources/budget-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgetActions.describeBudgetAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BudgetActions.DescribeBudgetActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBudgetActionsForAccount(request: BudgetActions.DescribeBudgetActionsForAccountRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BudgetActions.DescribeBudgetActionsForAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes all of the budget actions for an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgetActions.describeBudgetActionsForAccount({
    xAmzTarget:
      XAmzTargetDescribeBudgetActionsForAccount.AwsBudgetServiceGatewayDescribeBudgetActionsForAccount,
  });
} catch (err) {
  // TODO: Handle 'err' of type BudgetActions.DescribeBudgetActionsForAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgetActions
  .describeBudgetActionsForAccount({
    xAmzTarget:
      XAmzTargetDescribeBudgetActionsForAccount.AwsBudgetServiceGatewayDescribeBudgetActionsForAccount,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBudgetActionsForAccount](src/models/xamz-target-describe-budget-actions-for-account.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgetActions.describeBudgetActionsForAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BudgetActions.DescribeBudgetActionsForAccountError](src/resources/budget-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgetActions.describeBudgetActionsForAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BudgetActions.DescribeBudgetActionsForAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBudgetActionsForBudget(request: BudgetActions.DescribeBudgetActionsForBudgetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BudgetActions.DescribeBudgetActionsForBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes all of the budget actions for a budget.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgetActions.describeBudgetActionsForBudget({
    xAmzTarget:
      XAmzTargetDescribeBudgetActionsForBudget.AwsBudgetServiceGatewayDescribeBudgetActionsForBudget,
  });
} catch (err) {
  // TODO: Handle 'err' of type BudgetActions.DescribeBudgetActionsForBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgetActions
  .describeBudgetActionsForBudget({
    xAmzTarget:
      XAmzTargetDescribeBudgetActionsForBudget.AwsBudgetServiceGatewayDescribeBudgetActionsForBudget,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBudgetActionsForBudget](src/models/xamz-target-describe-budget-actions-for-budget.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgetActions.describeBudgetActionsForBudget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BudgetActions.DescribeBudgetActionsForBudgetError](src/resources/budget-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgetActions.describeBudgetActionsForBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BudgetActions.DescribeBudgetActionsForBudgetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeBudgetAction(request: BudgetActions.ExecuteBudgetActionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BudgetActions.ExecuteBudgetActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Executes a budget action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgetActions.executeBudgetAction({
    xAmzTarget: XAmzTargetExecuteBudgetAction.AwsBudgetServiceGatewayExecuteBudgetAction,
  });
} catch (err) {
  // TODO: Handle 'err' of type BudgetActions.ExecuteBudgetActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgetActions
  .executeBudgetAction({
    xAmzTarget: XAmzTargetExecuteBudgetAction.AwsBudgetServiceGatewayExecuteBudgetAction,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExecuteBudgetAction](src/models/xamz-target-execute-budget-action.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgetActions.executeBudgetAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BudgetActions.ExecuteBudgetActionError](src/resources/budget-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgetActions.executeBudgetAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BudgetActions.ExecuteBudgetActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBudgetAction(request: BudgetActions.UpdateBudgetActionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, BudgetActions.UpdateBudgetActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a budget action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgetActions.updateBudgetAction({
    xAmzTarget: XAmzTargetUpdateBudgetAction.AwsBudgetServiceGatewayUpdateBudgetAction,
  });
} catch (err) {
  // TODO: Handle 'err' of type BudgetActions.UpdateBudgetActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgetActions
  .updateBudgetAction({ xAmzTarget: XAmzTargetUpdateBudgetAction.AwsBudgetServiceGatewayUpdateBudgetAction })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateBudgetAction](src/models/xamz-target-update-budget-action.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgetActions.updateBudgetAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[BudgetActions.UpdateBudgetActionError](src/resources/budget-actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgetActions.updateBudgetAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, BudgetActions.UpdateBudgetActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Budgets

> Source: [Budgets](src/resources/budgets.ts)

<details>
<summary><code>createBudget(request: Budgets.CreateBudgetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Budgets.CreateBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a budget and, if included, notifications and subscribers. Only one of BudgetLimit or PlannedBudgetLimits can be present in the syntax at one time. Use the syntax that matches your use case. The Request Syntax section shows the BudgetLimit syntax. For PlannedBudgetLimits, see the Examples section. Similarly, only one set of filter and metric selections can be present in the syntax at one time. Either FilterExpression and Metrics or CostFilters and CostTypes, not both or a different combination. We recommend using FilterExpression and Metrics as they provide more flexible and powerful filtering capabilities. The Request Syntax section shows the FilterExpression/Metrics syntax.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgets.createBudget({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBudgetsApi.AwsBudgetServiceGatewayCreateBudget,
  });
} catch (err) {
  // TODO: Handle 'err' of type Budgets.CreateBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets
  .createBudget({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceBudgetsApi.AwsBudgetServiceGatewayCreateBudget,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceBudgetsApi](src/models/xamz-target-aws-cost-explorer-service-budgets-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.createBudget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Budgets.CreateBudgetError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.createBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Budgets.CreateBudgetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBudget(request: Budgets.DeleteBudgetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Budgets.DeleteBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a budget. You can delete your budget at any time. Deleting a budget also deletes the notifications and subscribers that are associated with that budget.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgets.deleteBudget({
    xAmzTarget: XAmzTargetDeleteBudget.AwsBudgetServiceGatewayDeleteBudget,
  });
} catch (err) {
  // TODO: Handle 'err' of type Budgets.DeleteBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets
  .deleteBudget({ xAmzTarget: XAmzTargetDeleteBudget.AwsBudgetServiceGatewayDeleteBudget })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteBudget](src/models/xamz-target-delete-budget.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.deleteBudget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Budgets.DeleteBudgetError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.deleteBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Budgets.DeleteBudgetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBudget(request: Budgets.DescribeBudgetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Budgets.DescribeBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a budget. The Request Syntax section shows the BudgetLimit syntax. For PlannedBudgetLimits, see the Examples section.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgets.describeBudget({
    xAmzTarget: XAmzTargetDescribeBudget.AwsBudgetServiceGatewayDescribeBudget,
  });
} catch (err) {
  // TODO: Handle 'err' of type Budgets.DescribeBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets
  .describeBudget({ xAmzTarget: XAmzTargetDescribeBudget.AwsBudgetServiceGatewayDescribeBudget })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBudget](src/models/xamz-target-describe-budget.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.describeBudget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Budgets.DescribeBudgetError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.describeBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Budgets.DescribeBudgetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBudgets(request: Budgets.DescribeBudgetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Budgets.DescribeBudgetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the budgets that are associated with an account. The Request Syntax section shows the BudgetLimit syntax. For PlannedBudgetLimits, see the Examples section.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgets.describeBudgets({
    xAmzTarget: XAmzTargetDescribeBudgets.AwsBudgetServiceGatewayDescribeBudgets,
  });
} catch (err) {
  // TODO: Handle 'err' of type Budgets.DescribeBudgetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets
  .describeBudgets({ xAmzTarget: XAmzTargetDescribeBudgets.AwsBudgetServiceGatewayDescribeBudgets })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBudgets](src/models/xamz-target-describe-budgets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.describeBudgets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Budgets.DescribeBudgetsError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.describeBudgets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Budgets.DescribeBudgetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBudget(request: Budgets.UpdateBudgetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Budgets.UpdateBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a budget. You can change every part of a budget except for the budgetName and the calculatedSpend. When you modify a budget, the calculatedSpend drops to zero until Amazon Web Services has new usage data to use for forecasting. Only one of BudgetLimit or PlannedBudgetLimits can be present in the syntax at one time. Use the syntax that matches your case. The Request Syntax section shows the BudgetLimit syntax. For PlannedBudgetLimits, see the Examples section. Similarly, only one set of filter and metric selections can be present in the syntax at one time. Either FilterExpression and Metrics or CostFilters and CostTypes, not both or a different combination. We recommend using FilterExpression and Metrics as they provide more flexible and powerful filtering capabilities. The Request Syntax section shows the FilterExpression/Metrics syntax.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.budgets.updateBudget({
    xAmzTarget: XAmzTargetUpdateBudget.AwsBudgetServiceGatewayUpdateBudget,
  });
} catch (err) {
  // TODO: Handle 'err' of type Budgets.UpdateBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.budgets
  .updateBudget({ xAmzTarget: XAmzTargetUpdateBudget.AwsBudgetServiceGatewayUpdateBudget })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateBudget](src/models/xamz-target-update-budget.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.budgets.updateBudget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Budgets.UpdateBudgetError](src/resources/budgets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.budgets.updateBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Budgets.UpdateBudgetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Contract

> Source: [Contract](src/resources/contract.ts)

<details>
<summary><code>associateContract(request: Contract.AssociateContractRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Contract.AssociateContractError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Private Pricing contracts let eligible payer accounts manage private pricing agreements with Amazon Web Services. This operation associates a private pricing contract with the caller's Amazon Web Services account. The caller must be a payer (management) account listed on the contract. This operation is idempotent, so retrying a request that already succeeded is safe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contract.associateContract({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceContractApi.AwsBillingAssociateContract,
  });
} catch (err) {
  // TODO: Handle 'err' of type Contract.AssociateContractError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contract
  .associateContract({ xAmzTarget: XAmzTargetAwsCostExplorerServiceContractApi.AwsBillingAssociateContract })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceContractApi](src/models/xamz-target-aws-cost-explorer-service-contract-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contract.associateContract(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Contract.AssociateContractError](src/resources/contract.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contract.associateContract(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Contract.AssociateContractError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateContract(request: Contract.DisassociateContractRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Contract.DisassociateContractError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the association between a private pricing contract and your Amazon Web Services account. The account must have been associated with the contract previously. This operation is idempotent, so retrying is safe.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contract.disassociateContract({
    xAmzTarget: XAmzTargetDisassociateContract.AwsBillingDisassociateContract,
  });
} catch (err) {
  // TODO: Handle 'err' of type Contract.DisassociateContractError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contract
  .disassociateContract({ xAmzTarget: XAmzTargetDisassociateContract.AwsBillingDisassociateContract })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateContract](src/models/xamz-target-disassociate-contract.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contract.disassociateContract(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Contract.DisassociateContractError](src/resources/contract.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contract.disassociateContract(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Contract.DisassociateContractError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContracts(request: Contract.ListContractsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Contract.ListContractsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the private pricing contracts that your Amazon Web Services account is an eligible payer account of. This operation is read-only and paginated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contract.listContracts({ xAmzTarget: XAmzTargetListContracts.AwsBillingListContracts });
} catch (err) {
  // TODO: Handle 'err' of type Contract.ListContractsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contract
  .listContracts({ xAmzTarget: XAmzTargetListContracts.AwsBillingListContracts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContracts](src/models/xamz-target-list-contracts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contract.listContracts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Contract.ListContractsError](src/resources/contract.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contract.listContracts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Contract.ListContractsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContractualInvestmentAttestation

> Source: [ContractualInvestmentAttestation](src/resources/contractual-investment-attestation.ts)

<details>
<summary><code>cancelContractualInvestmentAttestation(request: ContractualInvestmentAttestation.CancelContractualInvestmentAttestationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContractualInvestmentAttestation.CancelContractualInvestmentAttestationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a contractual investment attestation. This operation is idempotent, so retrying is safe. You can cancel an attestation only while it is still pending (its isCancellable value is true).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contractualInvestmentAttestation.cancelContractualInvestmentAttestation({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi.AwsBillingCancelContractualInvestmentAttestation,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContractualInvestmentAttestation.CancelContractualInvestmentAttestationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contractualInvestmentAttestation
  .cancelContractualInvestmentAttestation({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi.AwsBillingCancelContractualInvestmentAttestation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceContractualInvestmentAttestationApi](src/models/xamz-target-aws-cost-explorer-service-contractual-investment-attestation-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contractualInvestmentAttestation.cancelContractualInvestmentAttestation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContractualInvestmentAttestation.CancelContractualInvestmentAttestationError](src/resources/contractual-investment-attestation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contractualInvestmentAttestation.cancelContractualInvestmentAttestation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContractualInvestmentAttestation.CancelContractualInvestmentAttestationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createContractualInvestmentAttestation(request: ContractualInvestmentAttestation.CreateContractualInvestmentAttestationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContractualInvestmentAttestation.CreateContractualInvestmentAttestationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an attestation that claims an investment award for a completed milestone or outcome within a private pricing contract. Supply a clientToken to make the request idempotent so a safe retry does not create a duplicate attestation. This operation starts an asynchronous review and returns an attestationId while the attestation is pending.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contractualInvestmentAttestation.createContractualInvestmentAttestation({
    xAmzTarget:
      XAmzTargetCreateContractualInvestmentAttestation.AwsBillingCreateContractualInvestmentAttestation,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContractualInvestmentAttestation.CreateContractualInvestmentAttestationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contractualInvestmentAttestation
  .createContractualInvestmentAttestation({
    xAmzTarget:
      XAmzTargetCreateContractualInvestmentAttestation.AwsBillingCreateContractualInvestmentAttestation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateContractualInvestmentAttestation](src/models/xamz-target-create-contractual-investment-attestation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contractualInvestmentAttestation.createContractualInvestmentAttestation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContractualInvestmentAttestation.CreateContractualInvestmentAttestationError](src/resources/contractual-investment-attestation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contractualInvestmentAttestation.createContractualInvestmentAttestation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContractualInvestmentAttestation.CreateContractualInvestmentAttestationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContractualInvestmentAttestations(request: ContractualInvestmentAttestation.ListContractualInvestmentAttestationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContractualInvestmentAttestation.ListContractualInvestmentAttestationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the investment attestations submitted under a specific private pricing contract. Use this operation to track attestation status, including the terminal statuses DISBURSED, REJECTED, and CANCELLED. This operation is read-only and paginated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contractualInvestmentAttestation.listContractualInvestmentAttestations({
    xAmzTarget:
      XAmzTargetListContractualInvestmentAttestations.AwsBillingListContractualInvestmentAttestations,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContractualInvestmentAttestation.ListContractualInvestmentAttestationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contractualInvestmentAttestation
  .listContractualInvestmentAttestations({
    xAmzTarget:
      XAmzTargetListContractualInvestmentAttestations.AwsBillingListContractualInvestmentAttestations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContractualInvestmentAttestations](src/models/xamz-target-list-contractual-investment-attestations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contractualInvestmentAttestation.listContractualInvestmentAttestations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContractualInvestmentAttestation.ListContractualInvestmentAttestationsError](src/resources/contractual-investment-attestation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contractualInvestmentAttestation.listContractualInvestmentAttestations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContractualInvestmentAttestation.ListContractualInvestmentAttestationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CostAndUsage

> Source: [CostAndUsage](src/resources/cost-and-usage.ts)

<details>
<summary><code>getCostAndUsage(request: CostAndUsage.GetCostAndUsageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostAndUsage.GetCostAndUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves cost and usage metrics for your account. You can specify which cost and usage-related metric that you want the request to return. For example, you can specify BlendedCosts or UsageQuantity. You can also filter and group your data by various dimensions, such as SERVICE or AZ, in a specific time range. For a complete list of valid dimensions, see the GetDimensionValues operation. Management account in an organization in Organizations have access to all member accounts. For information about filter limitations, see Quotas and restrictions in the Billing and Cost Management User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costAndUsage.getCostAndUsage({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceCostAndUsageApi.AwsInsightsIndexServiceGetCostAndUsage,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostAndUsage.GetCostAndUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costAndUsage
  .getCostAndUsage({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceCostAndUsageApi.AwsInsightsIndexServiceGetCostAndUsage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceCostAndUsageApi](src/models/xamz-target-aws-cost-explorer-service-cost-and-usage-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costAndUsage.getCostAndUsage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostAndUsage.GetCostAndUsageError](src/resources/cost-and-usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costAndUsage.getCostAndUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostAndUsage.GetCostAndUsageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCostAndUsageWithResources(request: CostAndUsage.GetCostAndUsageWithResourcesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostAndUsage.GetCostAndUsageWithResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves cost and usage metrics with resources for your account. You can specify which cost and usage-related metric, such as BlendedCosts or UsageQuantity, that you want the request to return. You can also filter and group your data by various dimensions, such as SERVICE or AZ, in a specific time range. For a complete list of valid dimensions, see the GetDimensionValues operation. Management account in an organization in Organizations have access to all member accounts. Hourly granularity is only available for EC2-Instances (Elastic Compute Cloud) resource-level data. All other resource-level data is available at daily granularity. This is an opt-in only feature. You can enable this feature from the Cost Explorer Settings page. For information about how to access the Settings page, see Controlling Access for Cost Explorer in the Billing and Cost Management User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costAndUsage.getCostAndUsageWithResources({
    xAmzTarget: XAmzTargetGetCostAndUsageWithResources.AwsInsightsIndexServiceGetCostAndUsageWithResources,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostAndUsage.GetCostAndUsageWithResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costAndUsage
  .getCostAndUsageWithResources({
    xAmzTarget: XAmzTargetGetCostAndUsageWithResources.AwsInsightsIndexServiceGetCostAndUsageWithResources,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCostAndUsageWithResources](src/models/xamz-target-get-cost-and-usage-with-resources.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costAndUsage.getCostAndUsageWithResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostAndUsage.GetCostAndUsageWithResourcesError](src/resources/cost-and-usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costAndUsage.getCostAndUsageWithResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostAndUsage.GetCostAndUsageWithResourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDimensionValues(request: CostAndUsage.GetDimensionValuesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostAndUsage.GetDimensionValuesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves all available filter values for a specified filter over a period of time. You can search the dimension values for an arbitrary string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costAndUsage.getDimensionValues({
    xAmzTarget: XAmzTargetGetDimensionValues.AwsInsightsIndexServiceGetDimensionValues,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostAndUsage.GetDimensionValuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costAndUsage
  .getDimensionValues({ xAmzTarget: XAmzTargetGetDimensionValues.AwsInsightsIndexServiceGetDimensionValues })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDimensionValues](src/models/xamz-target-get-dimension-values.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costAndUsage.getDimensionValues(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostAndUsage.GetDimensionValuesError](src/resources/cost-and-usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costAndUsage.getDimensionValues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostAndUsage.GetDimensionValuesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CostCategories

> Source: [CostCategories](src/resources/cost-categories.ts)

<details>
<summary><code>createCostCategoryDefinition(request: CostCategories.CreateCostCategoryDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostCategories.CreateCostCategoryDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new cost category with the requested name and rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costCategories.createCostCategoryDefinition({
    xAmzTarget: XAmzTargetCreateCostCategoryDefinition.AwsInsightsIndexServiceCreateCostCategoryDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostCategories.CreateCostCategoryDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costCategories
  .createCostCategoryDefinition({
    xAmzTarget: XAmzTargetCreateCostCategoryDefinition.AwsInsightsIndexServiceCreateCostCategoryDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCostCategoryDefinition](src/models/xamz-target-create-cost-category-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costCategories.createCostCategoryDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostCategories.CreateCostCategoryDefinitionError](src/resources/cost-categories.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costCategories.createCostCategoryDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostCategories.CreateCostCategoryDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCostCategories(request: CostCategories.GetCostCategoriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostCategories.GetCostCategoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an array of cost category names and values incurred cost. If some cost category names and values are not associated with any cost, they will not be returned by this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costCategories.getCostCategories({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceCostCategoriesApi.AwsInsightsIndexServiceGetCostCategories,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostCategories.GetCostCategoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costCategories
  .getCostCategories({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceCostCategoriesApi.AwsInsightsIndexServiceGetCostCategories,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceCostCategoriesApi](src/models/xamz-target-aws-cost-explorer-service-cost-categories-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costCategories.getCostCategories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostCategories.GetCostCategoriesError](src/resources/cost-categories.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costCategories.getCostCategories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostCategories.GetCostCategoriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCostCategoryDefinitions(request: CostCategories.ListCostCategoryDefinitionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostCategories.ListCostCategoryDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the name, Amazon Resource Name (ARN), NumberOfRules and effective dates of all cost categories defined in the account. You have the option to use EffectiveOn and SupportedResourceTypes to return a list of cost categories that were active on a specific date. If there is no EffectiveOn specified, you’ll see cost categories that are effective on the current date. If cost category is still effective, EffectiveEnd is omitted in the response. ListCostCategoryDefinitions supports pagination. The request can have a MaxResults range up to 100.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costCategories.listCostCategoryDefinitions({
    xAmzTarget: XAmzTargetListCostCategoryDefinitions.AwsInsightsIndexServiceListCostCategoryDefinitions,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostCategories.ListCostCategoryDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costCategories
  .listCostCategoryDefinitions({
    xAmzTarget: XAmzTargetListCostCategoryDefinitions.AwsInsightsIndexServiceListCostCategoryDefinitions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCostCategoryDefinitions](src/models/xamz-target-list-cost-category-definitions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costCategories.listCostCategoryDefinitions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostCategories.ListCostCategoryDefinitionsError](src/resources/cost-categories.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costCategories.listCostCategoryDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostCategories.ListCostCategoryDefinitionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CostCategoryDefinition

> Source: [CostCategoryDefinition](src/resources/cost-category-definition.ts)

<details>
<summary><code>createCostCategoryDefinition2(request: CostCategoryDefinition.CreateCostCategoryDefinition2Request, options?: RequestOptions): ApiPromise&lt;undefined, CostCategoryDefinition.CreateCostCategoryDefinition2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new cost category with the requested name and rules.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costCategoryDefinition.createCostCategoryDefinition2({
    xAmzTarget: XAmzTargetCreateCostCategoryDefinition.AwsInsightsIndexServiceCreateCostCategoryDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostCategoryDefinition.CreateCostCategoryDefinition2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costCategoryDefinition
  .createCostCategoryDefinition2({
    xAmzTarget: XAmzTargetCreateCostCategoryDefinition.AwsInsightsIndexServiceCreateCostCategoryDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateCostCategoryDefinition](src/models/xamz-target-create-cost-category-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costCategoryDefinition.createCostCategoryDefinition2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostCategoryDefinition.CreateCostCategoryDefinition2Error](src/resources/cost-category-definition.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costCategoryDefinition.createCostCategoryDefinition2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostCategoryDefinition.CreateCostCategoryDefinition2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCostCategoryDefinition(request: CostCategoryDefinition.DeleteCostCategoryDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostCategoryDefinition.DeleteCostCategoryDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a cost category. Expenses from this month going forward will no longer be categorized with this cost category.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costCategoryDefinition.deleteCostCategoryDefinition({
    xAmzTarget: XAmzTargetDeleteCostCategoryDefinition.AwsInsightsIndexServiceDeleteCostCategoryDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostCategoryDefinition.DeleteCostCategoryDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costCategoryDefinition
  .deleteCostCategoryDefinition({
    xAmzTarget: XAmzTargetDeleteCostCategoryDefinition.AwsInsightsIndexServiceDeleteCostCategoryDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCostCategoryDefinition](src/models/xamz-target-delete-cost-category-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costCategoryDefinition.deleteCostCategoryDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostCategoryDefinition.DeleteCostCategoryDefinitionError](src/resources/cost-category-definition.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costCategoryDefinition.deleteCostCategoryDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostCategoryDefinition.DeleteCostCategoryDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCostCategoryDefinition(request: CostCategoryDefinition.DescribeCostCategoryDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostCategoryDefinition.DescribeCostCategoryDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the name, Amazon Resource Name (ARN), rules, definition, and effective dates of a cost category that's defined in the account. You have the option to use EffectiveOn to return a cost category that's active on a specific date. If there's no EffectiveOn specified, you see a Cost Category that's effective on the current date. If cost category is still effective, EffectiveEnd is omitted in the response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costCategoryDefinition.describeCostCategoryDefinition({
    xAmzTarget:
      XAmzTargetDescribeCostCategoryDefinition.AwsInsightsIndexServiceDescribeCostCategoryDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostCategoryDefinition.DescribeCostCategoryDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costCategoryDefinition
  .describeCostCategoryDefinition({
    xAmzTarget:
      XAmzTargetDescribeCostCategoryDefinition.AwsInsightsIndexServiceDescribeCostCategoryDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeCostCategoryDefinition](src/models/xamz-target-describe-cost-category-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costCategoryDefinition.describeCostCategoryDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostCategoryDefinition.DescribeCostCategoryDefinitionError](src/resources/cost-category-definition.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costCategoryDefinition.describeCostCategoryDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostCategoryDefinition.DescribeCostCategoryDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCostCategoryDefinitions2(request: CostCategoryDefinition.ListCostCategoryDefinitions2Request, options?: RequestOptions): ApiPromise&lt;undefined, CostCategoryDefinition.ListCostCategoryDefinitions2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the name, Amazon Resource Name (ARN), NumberOfRules and effective dates of all cost categories defined in the account. You have the option to use EffectiveOn and SupportedResourceTypes to return a list of cost categories that were active on a specific date. If there is no EffectiveOn specified, you’ll see cost categories that are effective on the current date. If cost category is still effective, EffectiveEnd is omitted in the response. ListCostCategoryDefinitions supports pagination. The request can have a MaxResults range up to 100.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costCategoryDefinition.listCostCategoryDefinitions2({
    xAmzTarget: XAmzTargetListCostCategoryDefinitions.AwsInsightsIndexServiceListCostCategoryDefinitions,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostCategoryDefinition.ListCostCategoryDefinitions2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costCategoryDefinition
  .listCostCategoryDefinitions2({
    xAmzTarget: XAmzTargetListCostCategoryDefinitions.AwsInsightsIndexServiceListCostCategoryDefinitions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCostCategoryDefinitions](src/models/xamz-target-list-cost-category-definitions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costCategoryDefinition.listCostCategoryDefinitions2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostCategoryDefinition.ListCostCategoryDefinitions2Error](src/resources/cost-category-definition.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costCategoryDefinition.listCostCategoryDefinitions2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostCategoryDefinition.ListCostCategoryDefinitions2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCostCategoryDefinition(request: CostCategoryDefinition.UpdateCostCategoryDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CostCategoryDefinition.UpdateCostCategoryDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing cost category. Changes made to the cost category rules will be used to categorize the current month’s expenses and future expenses. This won’t change categorization for the previous months.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.costCategoryDefinition.updateCostCategoryDefinition({
    xAmzTarget: XAmzTargetUpdateCostCategoryDefinition.AwsInsightsIndexServiceUpdateCostCategoryDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type CostCategoryDefinition.UpdateCostCategoryDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.costCategoryDefinition
  .updateCostCategoryDefinition({
    xAmzTarget: XAmzTargetUpdateCostCategoryDefinition.AwsInsightsIndexServiceUpdateCostCategoryDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCostCategoryDefinition](src/models/xamz-target-update-cost-category-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.costCategoryDefinition.updateCostCategoryDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CostCategoryDefinition.UpdateCostCategoryDefinitionError](src/resources/cost-category-definition.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.costCategoryDefinition.updateCostCategoryDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CostCategoryDefinition.UpdateCostCategoryDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Dashboard

> Source: [Dashboard](src/resources/dashboard.ts)

<details>
<summary><code>createDashboard(request: Dashboard.CreateDashboardRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.CreateDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new dashboard that can contain multiple widgets displaying cost and usage data. You can add custom widgets or use predefined widgets, arranging them in your preferred layout.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.createDashboard({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceDashboardApi.AwsbcmDashboardsServiceCreateDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.CreateDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .createDashboard({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceDashboardApi.AwsbcmDashboardsServiceCreateDashboard,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceDashboardApi](src/models/xamz-target-aws-cost-explorer-service-dashboard-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.createDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.CreateDashboardError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.createDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.CreateDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDashboard(request: Dashboard.DeleteDashboardRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.DeleteDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified dashboard. This action cannot be undone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.deleteDashboard({
    xAmzTarget: XAmzTargetDeleteDashboard.AwsbcmDashboardsServiceDeleteDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.DeleteDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .deleteDashboard({ xAmzTarget: XAmzTargetDeleteDashboard.AwsbcmDashboardsServiceDeleteDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDashboard](src/models/xamz-target-delete-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.deleteDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.DeleteDashboardError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.deleteDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.DeleteDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDashboard(request: Dashboard.GetDashboardRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.GetDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the configuration and metadata of a specified dashboard, including its widgets and layout settings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.getDashboard({
    xAmzTarget: XAmzTargetGetDashboard.AwsbcmDashboardsServiceGetDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.GetDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .getDashboard({ xAmzTarget: XAmzTargetGetDashboard.AwsbcmDashboardsServiceGetDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDashboard](src/models/xamz-target-get-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.getDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.GetDashboardError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.getDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.GetDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDashboards(request: Dashboard.ListDashboardsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.ListDashboardsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all dashboards in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.listDashboards({
    xAmzTarget: XAmzTargetListDashboards.AwsbcmDashboardsServiceListDashboards,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.ListDashboardsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .listDashboards({ xAmzTarget: XAmzTargetListDashboards.AwsbcmDashboardsServiceListDashboards })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDashboards](src/models/xamz-target-list-dashboards.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.listDashboards(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.ListDashboardsError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.listDashboards(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.ListDashboardsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDashboard(request: Dashboard.UpdateDashboardRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Dashboard.UpdateDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing dashboard's properties, including its name, description, and widget configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dashboard.updateDashboard({
    xAmzTarget: XAmzTargetUpdateDashboard.AwsbcmDashboardsServiceUpdateDashboard,
  });
} catch (err) {
  // TODO: Handle 'err' of type Dashboard.UpdateDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboard
  .updateDashboard({ xAmzTarget: XAmzTargetUpdateDashboard.AwsbcmDashboardsServiceUpdateDashboard })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDashboard](src/models/xamz-target-update-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboard.updateDashboard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Dashboard.UpdateDashboardError](src/resources/dashboard.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboard.updateDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Dashboard.UpdateDashboardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ExportApi

> Source: [ExportApi](src/resources/export-api.ts)

<details>
<summary><code>createExport(request: ExportApi.CreateExportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExportApi.CreateExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a data export and specifies the data query, the delivery preference, and any optional resource tags. A DataQuery consists of both a QueryStatement and TableConfigurations. The QueryStatement is an SQL statement. Data Exports only supports a limited subset of the SQL syntax. For more information on the SQL syntax that is supported, see Data query. To view the available tables and columns, see the Data Exports table dictionary. The TableConfigurations is a collection of specified TableProperties for the table being queried in the QueryStatement. TableProperties are additional configurations you can provide to change the data and schema of a table. Each table can have different TableProperties. However, tables are not required to have any TableProperties. Each table property has a default value that it assumes if not specified. For more information on table configurations, see Data query. To view the table properties available for each table, see the Data Exports table dictionary or use the ListTables API to get a response of all tables and their available properties.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportApi.createExport({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceExportApi.AwsBillingAndCostManagementDataExportsCreateExport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportApi.CreateExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportApi
  .createExport({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceExportApi.AwsBillingAndCostManagementDataExportsCreateExport,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceExportApi](src/models/xamz-target-aws-cost-explorer-service-export-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportApi.createExport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportApi.CreateExportError](src/resources/export-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportApi.createExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportApi.CreateExportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteExport(request: ExportApi.DeleteExportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExportApi.DeleteExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing data export.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportApi.deleteExport({
    xAmzTarget: XAmzTargetDeleteExport.AwsBillingAndCostManagementDataExportsDeleteExport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportApi.DeleteExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportApi
  .deleteExport({ xAmzTarget: XAmzTargetDeleteExport.AwsBillingAndCostManagementDataExportsDeleteExport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteExport](src/models/xamz-target-delete-export.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportApi.deleteExport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportApi.DeleteExportError](src/resources/export-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportApi.deleteExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportApi.DeleteExportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExport(request: ExportApi.GetExportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExportApi.GetExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Views the definition of an existing data export.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportApi.getExport({
    xAmzTarget: XAmzTargetGetExport.AwsBillingAndCostManagementDataExportsGetExport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportApi.GetExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportApi
  .getExport({ xAmzTarget: XAmzTargetGetExport.AwsBillingAndCostManagementDataExportsGetExport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetExport](src/models/xamz-target-get-export.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportApi.getExport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportApi.GetExportError](src/resources/export-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportApi.getExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportApi.GetExportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExports(request: ExportApi.ListExportsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExportApi.ListExportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all data export definitions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportApi.listExports({
    xAmzTarget: XAmzTargetListExports.AwsBillingAndCostManagementDataExportsListExports,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportApi.ListExportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportApi
  .listExports({ xAmzTarget: XAmzTargetListExports.AwsBillingAndCostManagementDataExportsListExports })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListExports](src/models/xamz-target-list-exports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportApi.listExports(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportApi.ListExportsError](src/resources/export-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportApi.listExports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportApi.ListExportsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateExport(request: ExportApi.UpdateExportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ExportApi.UpdateExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing data export by overwriting all export parameters. All export parameters must be provided in the UpdateExport request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.exportApi.updateExport({
    xAmzTarget: XAmzTargetUpdateExport.AwsBillingAndCostManagementDataExportsUpdateExport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ExportApi.UpdateExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.exportApi
  .updateExport({ xAmzTarget: XAmzTargetUpdateExport.AwsBillingAndCostManagementDataExportsUpdateExport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateExport](src/models/xamz-target-update-export.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.exportApi.updateExport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ExportApi.UpdateExportError](src/resources/export-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.exportApi.updateExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ExportApi.UpdateExportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Forecasting

> Source: [Forecasting](src/resources/forecasting.ts)

<details>
<summary><code>getCostForecast(request: Forecasting.GetCostForecastRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Forecasting.GetCostForecastError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a forecast for how much Amazon Web Services predicts that you will spend over the forecast time period that you select, based on your past costs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.forecasting.getCostForecast({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceForecastingApi.AwsInsightsIndexServiceGetCostForecast,
  });
} catch (err) {
  // TODO: Handle 'err' of type Forecasting.GetCostForecastError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.forecasting
  .getCostForecast({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceForecastingApi.AwsInsightsIndexServiceGetCostForecast,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceForecastingApi](src/models/xamz-target-aws-cost-explorer-service-forecasting-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.forecasting.getCostForecast(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Forecasting.GetCostForecastError](src/resources/forecasting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.forecasting.getCostForecast(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Forecasting.GetCostForecastError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsageForecast(request: Forecasting.GetUsageForecastRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Forecasting.GetUsageForecastError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a forecast for how much Amazon Web Services predicts that you will use over the forecast time period that you select, based on your past usage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.forecasting.getUsageForecast({
    xAmzTarget: XAmzTargetGetUsageForecast.AwsInsightsIndexServiceGetUsageForecast,
  });
} catch (err) {
  // TODO: Handle 'err' of type Forecasting.GetUsageForecastError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.forecasting
  .getUsageForecast({ xAmzTarget: XAmzTargetGetUsageForecast.AwsInsightsIndexServiceGetUsageForecast })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetUsageForecast](src/models/xamz-target-get-usage-forecast.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.forecasting.getUsageForecast(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Forecasting.GetUsageForecastError](src/resources/forecasting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.forecasting.getUsageForecast(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Forecasting.GetUsageForecastError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InvoiceUnitApi

> Source: [InvoiceUnitApi](src/resources/invoice-unit-api.ts)

<details>
<summary><code>createInvoiceUnit(request: InvoiceUnitApi.CreateInvoiceUnitRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InvoiceUnitApi.CreateInvoiceUnitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This creates a new invoice unit with the provided definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.invoiceUnitApi.createInvoiceUnit({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceInvoiceUnitApi.InvoicingCreateInvoiceUnit,
  });
} catch (err) {
  // TODO: Handle 'err' of type InvoiceUnitApi.CreateInvoiceUnitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invoiceUnitApi
  .createInvoiceUnit({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceInvoiceUnitApi.InvoicingCreateInvoiceUnit,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceInvoiceUnitApi](src/models/xamz-target-aws-cost-explorer-service-invoice-unit-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invoiceUnitApi.createInvoiceUnit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InvoiceUnitApi.CreateInvoiceUnitError](src/resources/invoice-unit-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invoiceUnitApi.createInvoiceUnit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InvoiceUnitApi.CreateInvoiceUnitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInvoiceUnit(request: InvoiceUnitApi.DeleteInvoiceUnitRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InvoiceUnitApi.DeleteInvoiceUnitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This deletes an invoice unit with the provided invoice unit ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.invoiceUnitApi.deleteInvoiceUnit({
    xAmzTarget: XAmzTargetDeleteInvoiceUnit.InvoicingDeleteInvoiceUnit,
  });
} catch (err) {
  // TODO: Handle 'err' of type InvoiceUnitApi.DeleteInvoiceUnitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invoiceUnitApi
  .deleteInvoiceUnit({ xAmzTarget: XAmzTargetDeleteInvoiceUnit.InvoicingDeleteInvoiceUnit })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteInvoiceUnit](src/models/xamz-target-delete-invoice-unit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invoiceUnitApi.deleteInvoiceUnit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InvoiceUnitApi.DeleteInvoiceUnitError](src/resources/invoice-unit-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invoiceUnitApi.deleteInvoiceUnit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InvoiceUnitApi.DeleteInvoiceUnitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInvoiceUnit(request: InvoiceUnitApi.GetInvoiceUnitRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InvoiceUnitApi.GetInvoiceUnitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This retrieves the invoice unit definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.invoiceUnitApi.getInvoiceUnit({
    xAmzTarget: XAmzTargetGetInvoiceUnit.InvoicingGetInvoiceUnit,
  });
} catch (err) {
  // TODO: Handle 'err' of type InvoiceUnitApi.GetInvoiceUnitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invoiceUnitApi
  .getInvoiceUnit({ xAmzTarget: XAmzTargetGetInvoiceUnit.InvoicingGetInvoiceUnit })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInvoiceUnit](src/models/xamz-target-get-invoice-unit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invoiceUnitApi.getInvoiceUnit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InvoiceUnitApi.GetInvoiceUnitError](src/resources/invoice-unit-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invoiceUnitApi.getInvoiceUnit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InvoiceUnitApi.GetInvoiceUnitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInvoiceUnits(request: InvoiceUnitApi.ListInvoiceUnitsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InvoiceUnitApi.ListInvoiceUnitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This fetches a list of all invoice unit definitions for a given account, as of the provided AsOf date.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.invoiceUnitApi.listInvoiceUnits({
    xAmzTarget: XAmzTargetListInvoiceUnits.InvoicingListInvoiceUnits,
  });
} catch (err) {
  // TODO: Handle 'err' of type InvoiceUnitApi.ListInvoiceUnitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invoiceUnitApi
  .listInvoiceUnits({ xAmzTarget: XAmzTargetListInvoiceUnits.InvoicingListInvoiceUnits })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInvoiceUnits](src/models/xamz-target-list-invoice-units.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invoiceUnitApi.listInvoiceUnits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InvoiceUnitApi.ListInvoiceUnitsError](src/resources/invoice-unit-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invoiceUnitApi.listInvoiceUnits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InvoiceUnitApi.ListInvoiceUnitsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateInvoiceUnit(request: InvoiceUnitApi.UpdateInvoiceUnitRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, InvoiceUnitApi.UpdateInvoiceUnitError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

You can update the invoice unit configuration at any time, and Amazon Web Services will use the latest configuration at the end of the month.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.invoiceUnitApi.updateInvoiceUnit({
    xAmzTarget: XAmzTargetUpdateInvoiceUnit.InvoicingUpdateInvoiceUnit,
  });
} catch (err) {
  // TODO: Handle 'err' of type InvoiceUnitApi.UpdateInvoiceUnitError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.invoiceUnitApi
  .updateInvoiceUnit({ xAmzTarget: XAmzTargetUpdateInvoiceUnit.InvoicingUpdateInvoiceUnit })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateInvoiceUnit](src/models/xamz-target-update-invoice-unit.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.invoiceUnitApi.updateInvoiceUnit(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InvoiceUnitApi.UpdateInvoiceUnitError](src/resources/invoice-unit-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.invoiceUnitApi.updateInvoiceUnit(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InvoiceUnitApi.UpdateInvoiceUnitError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Notifications

> Source: [Notifications](src/resources/notifications.ts)

<details>
<summary><code>createNotification(request: Notifications.CreateNotificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Notifications.CreateNotificationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a notification. You must create the budget before you create the associated notification.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notifications.createNotification({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceNotificationsApi.AwsBudgetServiceGatewayCreateNotification,
  });
} catch (err) {
  // TODO: Handle 'err' of type Notifications.CreateNotificationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .createNotification({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceNotificationsApi.AwsBudgetServiceGatewayCreateNotification,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceNotificationsApi](src/models/xamz-target-aws-cost-explorer-service-notifications-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.createNotification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Notifications.CreateNotificationError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.createNotification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Notifications.CreateNotificationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteNotification(request: Notifications.DeleteNotificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Notifications.DeleteNotificationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a notification. Deleting a notification also deletes the subscribers that are associated with the notification.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notifications.deleteNotification({
    xAmzTarget: XAmzTargetDeleteNotification.AwsBudgetServiceGatewayDeleteNotification,
  });
} catch (err) {
  // TODO: Handle 'err' of type Notifications.DeleteNotificationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .deleteNotification({ xAmzTarget: XAmzTargetDeleteNotification.AwsBudgetServiceGatewayDeleteNotification })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteNotification](src/models/xamz-target-delete-notification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.deleteNotification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Notifications.DeleteNotificationError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.deleteNotification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Notifications.DeleteNotificationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeNotificationsForBudget(request: Notifications.DescribeNotificationsForBudgetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Notifications.DescribeNotificationsForBudgetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the notifications that are associated with a budget.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notifications.describeNotificationsForBudget({
    xAmzTarget:
      XAmzTargetDescribeNotificationsForBudget.AwsBudgetServiceGatewayDescribeNotificationsForBudget,
  });
} catch (err) {
  // TODO: Handle 'err' of type Notifications.DescribeNotificationsForBudgetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .describeNotificationsForBudget({
    xAmzTarget:
      XAmzTargetDescribeNotificationsForBudget.AwsBudgetServiceGatewayDescribeNotificationsForBudget,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeNotificationsForBudget](src/models/xamz-target-describe-notifications-for-budget.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.describeNotificationsForBudget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Notifications.DescribeNotificationsForBudgetError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.describeNotificationsForBudget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Notifications.DescribeNotificationsForBudgetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNotification(request: Notifications.UpdateNotificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Notifications.UpdateNotificationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a notification.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.notifications.updateNotification({
    xAmzTarget: XAmzTargetUpdateNotification.AwsBudgetServiceGatewayUpdateNotification,
  });
} catch (err) {
  // TODO: Handle 'err' of type Notifications.UpdateNotificationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.notifications
  .updateNotification({ xAmzTarget: XAmzTargetUpdateNotification.AwsBudgetServiceGatewayUpdateNotification })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateNotification](src/models/xamz-target-update-notification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.notifications.updateNotification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Notifications.UpdateNotificationError](src/resources/notifications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.notifications.updateNotification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Notifications.UpdateNotificationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>associateAccounts(request?: Operations.AssociateAccountsRequestParams, options?: RequestOptions): ApiPromise&lt;AssociateAccountsOutput, Operations.AssociateAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Connects an array of account IDs in a consolidated billing family to a predefined billing group. The account IDs must be a part of the consolidated billing family during the current month, and not already associated with another billing group. The maximum number of accounts that can be associated in one call is 30.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.associateAccounts();
  // TODO: Handle 'response' of type AssociateAccountsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociateAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.associateAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateAccountsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssociateAccountsRequest](src/models/associate-accounts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associateAccounts(request)`

- **OnSuccess**: <code>[AssociateAccountsOutput](src/models/associate-accounts-output.ts)</code>
- **OnError**: throws <code>[Operations.AssociateAccountsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associateAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateAccountsOutput, Operations.AssociateAccountsError&gt;</code>, with `result.value` of type <code>[AssociateAccountsOutput](src/models/associate-accounts-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>associatePricingRules(request?: Operations.AssociatePricingRulesRequestParams, options?: RequestOptions): ApiPromise&lt;AssociatePricingRulesOutput, Operations.AssociatePricingRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Connects an array of PricingRuleArns to a defined PricingPlan. The maximum number PricingRuleArn that can be associated in one call is 30.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.associatePricingRules();
  // TODO: Handle 'response' of type AssociatePricingRulesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.AssociatePricingRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.associatePricingRules().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociatePricingRulesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssociatePricingRulesRequest](src/models/associate-pricing-rules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.associatePricingRules(request)`

- **OnSuccess**: <code>[AssociatePricingRulesOutput](src/models/associate-pricing-rules-output.ts)</code>
- **OnError**: throws <code>[Operations.AssociatePricingRulesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.associatePricingRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociatePricingRulesOutput, Operations.AssociatePricingRulesError&gt;</code>, with `result.value` of type <code>[AssociatePricingRulesOutput](src/models/associate-pricing-rules-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchAssociateResourcesToCustomLineItem(request?: Operations.BatchAssociateResourcesToCustomLineItemRequestParams, options?: RequestOptions): ApiPromise&lt;BatchAssociateResourcesToCustomLineItemOutput, Operations.BatchAssociateResourcesToCustomLineItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a batch of resources to a percentage custom line item.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchAssociateResourcesToCustomLineItem();
  // TODO: Handle 'response' of type BatchAssociateResourcesToCustomLineItemOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchAssociateResourcesToCustomLineItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchAssociateResourcesToCustomLineItem().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchAssociateResourcesToCustomLineItemOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchAssociateResourcesToCustomLineItemRequest](src/models/batch-associate-resources-to-custom-line-item-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchAssociateResourcesToCustomLineItem(request)`

- **OnSuccess**: <code>[BatchAssociateResourcesToCustomLineItemOutput](src/models/batch-associate-resources-to-custom-line-item-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchAssociateResourcesToCustomLineItemError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchAssociateResourcesToCustomLineItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchAssociateResourcesToCustomLineItemOutput, Operations.BatchAssociateResourcesToCustomLineItemError&gt;</code>, with `result.value` of type <code>[BatchAssociateResourcesToCustomLineItemOutput](src/models/batch-associate-resources-to-custom-line-item-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteTaxRegistration(request?: Operations.BatchDeleteTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;BatchDeleteTaxRegistrationResponse, Operations.BatchDeleteTaxRegistrationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes tax registration for multiple accounts in batch. This can be used to delete tax registrations for up to five accounts in one batch. This API operation can't be used to delete your tax registration in Brazil. Use the Payment preferences page in the Billing and Cost Management console instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchDeleteTaxRegistration();
  // TODO: Handle 'response' of type BatchDeleteTaxRegistrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchDeleteTaxRegistrationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchDeleteTaxRegistration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDeleteTaxRegistrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchDeleteTaxRegistrationRequest](src/models/batch-delete-tax-registration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchDeleteTaxRegistration(request)`

- **OnSuccess**: <code>[BatchDeleteTaxRegistrationResponse](src/models/batch-delete-tax-registration-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchDeleteTaxRegistrationApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchDeleteTaxRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDeleteTaxRegistrationResponse, Operations.BatchDeleteTaxRegistrationApiError&gt;</code>, with `result.value` of type <code>[BatchDeleteTaxRegistrationResponse](src/models/batch-delete-tax-registration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDisassociateResourcesFromCustomLineItem(request?: Operations.BatchDisassociateResourcesFromCustomLineItemRequestParams, options?: RequestOptions): ApiPromise&lt;BatchDisassociateResourcesFromCustomLineItemOutput, Operations.BatchDisassociateResourcesFromCustomLineItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a batch of resources from a percentage custom line item.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchDisassociateResourcesFromCustomLineItem();
  // TODO: Handle 'response' of type BatchDisassociateResourcesFromCustomLineItemOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchDisassociateResourcesFromCustomLineItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchDisassociateResourcesFromCustomLineItem().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDisassociateResourcesFromCustomLineItemOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchDisassociateResourcesFromCustomLineItemRequest](src/models/batch-disassociate-resources-from-custom-line-item-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchDisassociateResourcesFromCustomLineItem(request)`

- **OnSuccess**: <code>[BatchDisassociateResourcesFromCustomLineItemOutput](src/models/batch-disassociate-resources-from-custom-line-item-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchDisassociateResourcesFromCustomLineItemError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchDisassociateResourcesFromCustomLineItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDisassociateResourcesFromCustomLineItemOutput, Operations.BatchDisassociateResourcesFromCustomLineItemError&gt;</code>, with `result.value` of type <code>[BatchDisassociateResourcesFromCustomLineItemOutput](src/models/batch-disassociate-resources-from-custom-line-item-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetInvoiceProfile(request: Operations.BatchGetInvoiceProfileRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.BatchGetInvoiceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This gets the invoice profile associated with a set of accounts. The accounts must be linked accounts under the requester management account organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.batchGetInvoiceProfile({
    xAmzTarget: XAmzTargetBatchGetInvoiceProfile.InvoicingBatchGetInvoiceProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetInvoiceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchGetInvoiceProfile({ xAmzTarget: XAmzTargetBatchGetInvoiceProfile.InvoicingBatchGetInvoiceProfile })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchGetInvoiceProfile](src/models/xamz-target-batch-get-invoice-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetInvoiceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.BatchGetInvoiceProfileError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetInvoiceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.BatchGetInvoiceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetTaxExemptions(request?: Operations.BatchGetTaxExemptionsRequestParams, options?: RequestOptions): ApiPromise&lt;BatchGetTaxExemptionsResponse, Operations.BatchGetTaxExemptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the active tax exemptions for a given list of accounts. The IAM action is tax:GetExemptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetTaxExemptions();
  // TODO: Handle 'response' of type BatchGetTaxExemptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetTaxExemptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchGetTaxExemptions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetTaxExemptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetTaxExemptionsRequest](src/models/batch-get-tax-exemptions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetTaxExemptions(request)`

- **OnSuccess**: <code>[BatchGetTaxExemptionsResponse](src/models/batch-get-tax-exemptions-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetTaxExemptionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetTaxExemptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetTaxExemptionsResponse, Operations.BatchGetTaxExemptionsError&gt;</code>, with `result.value` of type <code>[BatchGetTaxExemptionsResponse](src/models/batch-get-tax-exemptions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchPutTaxRegistration(request?: Operations.BatchPutTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;BatchPutTaxRegistrationResponse, Operations.BatchPutTaxRegistrationApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates tax registration for multiple accounts in batch. This can be used to add or update tax registrations for up to five accounts in one batch. You can't set a TRN if there's a pending TRN. You'll need to delete the pending TRN first. To call this API operation for specific countries, see the following country-specific requirements. Argentina RegistrationType valid values are CUIT (Clave Única de Identificación Tributaria) and CDI (Clave de Identificación). Bangladesh You must specify the tax registration certificate document in the taxRegistrationDocuments field of the VerificationDetails object. Brazil You must complete the tax registration process in the Payment preferences page in the Billing and Cost Management console. After your TRN and billing address are verified, you can call this API operation. For Amazon Web Services accounts created through Organizations, you can call this API operation when you don't have a billing address. Colombia You can provide a Registro Único Tributario (RUT) document in the verificationDetails field. If you provide the RUT document, you do not need to provide address and legal name. These will be populated based on your document. Geo

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchPutTaxRegistration();
  // TODO: Handle 'response' of type BatchPutTaxRegistrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchPutTaxRegistrationApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchPutTaxRegistration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchPutTaxRegistrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchPutTaxRegistrationRequest](src/models/batch-put-tax-registration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchPutTaxRegistration(request)`

- **OnSuccess**: <code>[BatchPutTaxRegistrationResponse](src/models/batch-put-tax-registration-response.ts)</code>
- **OnError**: throws <code>[Operations.BatchPutTaxRegistrationApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchPutTaxRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchPutTaxRegistrationResponse, Operations.BatchPutTaxRegistrationApiError&gt;</code>, with `result.value` of type <code>[BatchPutTaxRegistrationResponse](src/models/batch-put-tax-registration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createBillingGroup(request?: Operations.CreateBillingGroupRequestParams, options?: RequestOptions): ApiPromise&lt;CreateBillingGroupOutput, Operations.CreateBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a billing group that resembles a consolidated billing family that Amazon Web Services charges, based off of the predefined pricing plan computation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createBillingGroup();
  // TODO: Handle 'response' of type CreateBillingGroupOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createBillingGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateBillingGroupOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that you specify to ensure idempotency of the request. Idempotency ensures that an API request completes no more than one time. With an idempotent request, if the original request completes successfully, any subsequent retries complete successfully without performing any further actions. |
| <code>body?</code> | <code>[CreateBillingGroupRequest](src/models/create-billing-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createBillingGroup(request)`

- **OnSuccess**: <code>[CreateBillingGroupOutput](src/models/create-billing-group-output.ts)</code>
- **OnError**: throws <code>[Operations.CreateBillingGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateBillingGroupOutput, Operations.CreateBillingGroupError&gt;</code>, with `result.value` of type <code>[CreateBillingGroupOutput](src/models/create-billing-group-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCustomLineItem(request?: Operations.CreateCustomLineItemRequestParams, options?: RequestOptions): ApiPromise&lt;CreateCustomLineItemOutput, Operations.CreateCustomLineItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a custom line item that can be used to create a one-time fixed charge that can be applied to a single billing group for the current or previous billing period. The one-time fixed charge is either a fee or discount.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createCustomLineItem();
  // TODO: Handle 'response' of type CreateCustomLineItemOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateCustomLineItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createCustomLineItem().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCustomLineItemOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that you specify to ensure idempotency of the request. Idempotency ensures that an API request completes no more than one time. With an idempotent request, if the original request completes successfully, any subsequent retries complete successfully without performing any further actions. |
| <code>body?</code> | <code>[CreateCustomLineItemRequest](src/models/create-custom-line-item-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createCustomLineItem(request)`

- **OnSuccess**: <code>[CreateCustomLineItemOutput](src/models/create-custom-line-item-output.ts)</code>
- **OnError**: throws <code>[Operations.CreateCustomLineItemError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createCustomLineItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCustomLineItemOutput, Operations.CreateCustomLineItemError&gt;</code>, with `result.value` of type <code>[CreateCustomLineItemOutput](src/models/create-custom-line-item-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPricingPlan(request?: Operations.CreatePricingPlanRequestParams, options?: RequestOptions): ApiPromise&lt;CreatePricingPlanOutput, Operations.CreatePricingPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a pricing plan that is used for computing Amazon Web Services charges for billing groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createPricingPlan();
  // TODO: Handle 'response' of type CreatePricingPlanOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePricingPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createPricingPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePricingPlanOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that you specify to ensure idempotency of the request. Idempotency ensures that an API request completes no more than one time. With an idempotent request, if the original request completes successfully, any subsequent retries complete successfully without performing any further actions. |
| <code>body?</code> | <code>[CreatePricingPlanRequest](src/models/create-pricing-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPricingPlan(request)`

- **OnSuccess**: <code>[CreatePricingPlanOutput](src/models/create-pricing-plan-output.ts)</code>
- **OnError**: throws <code>[Operations.CreatePricingPlanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPricingPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePricingPlanOutput, Operations.CreatePricingPlanError&gt;</code>, with `result.value` of type <code>[CreatePricingPlanOutput](src/models/create-pricing-plan-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPricingRule(request?: Operations.CreatePricingRuleRequestParams, options?: RequestOptions): ApiPromise&lt;CreatePricingRuleOutput, Operations.CreatePricingRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a pricing rule can be associated to a pricing plan, or a set of pricing plans.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createPricingRule();
  // TODO: Handle 'response' of type CreatePricingRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePricingRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createPricingRule().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePricingRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that you specify to ensure idempotency of the request. Idempotency ensures that an API request completes no more than one time. With an idempotent request, if the original request completes successfully, any subsequent retries complete successfully without performing any further actions. |
| <code>body?</code> | <code>[CreatePricingRuleRequest](src/models/create-pricing-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPricingRule(request)`

- **OnSuccess**: <code>[CreatePricingRuleOutput](src/models/create-pricing-rule-output.ts)</code>
- **OnError**: throws <code>[Operations.CreatePricingRuleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPricingRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePricingRuleOutput, Operations.CreatePricingRuleError&gt;</code>, with `result.value` of type <code>[CreatePricingRuleOutput](src/models/create-pricing-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSavingsPlan(request?: Operations.CreateSavingsPlanRequestParams, options?: RequestOptions): ApiPromise&lt;CreateSavingsPlanResponse, Operations.CreateSavingsPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Savings Plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createSavingsPlan();
  // TODO: Handle 'response' of type CreateSavingsPlanResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateSavingsPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createSavingsPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSavingsPlanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateSavingsPlanRequest](src/models/create-savings-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createSavingsPlan(request)`

- **OnSuccess**: <code>[CreateSavingsPlanResponse](src/models/create-savings-plan-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateSavingsPlanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createSavingsPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSavingsPlanResponse, Operations.CreateSavingsPlanError&gt;</code>, with `result.value` of type <code>[CreateSavingsPlanResponse](src/models/create-savings-plan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBillingGroup(request?: Operations.DeleteBillingGroupRequestParams, options?: RequestOptions): ApiPromise&lt;DeleteBillingGroupOutput, Operations.DeleteBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a billing group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteBillingGroup();
  // TODO: Handle 'response' of type DeleteBillingGroupOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteBillingGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteBillingGroupOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteBillingGroupRequest](src/models/delete-billing-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteBillingGroup(request)`

- **OnSuccess**: <code>[DeleteBillingGroupOutput](src/models/delete-billing-group-output.ts)</code>
- **OnError**: throws <code>[Operations.DeleteBillingGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteBillingGroupOutput, Operations.DeleteBillingGroupError&gt;</code>, with `result.value` of type <code>[DeleteBillingGroupOutput](src/models/delete-billing-group-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCustomLineItem(request?: Operations.DeleteCustomLineItemRequestParams, options?: RequestOptions): ApiPromise&lt;DeleteCustomLineItemOutput, Operations.DeleteCustomLineItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the custom line item identified by the given ARN in the current, or previous billing period.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteCustomLineItem();
  // TODO: Handle 'response' of type DeleteCustomLineItemOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteCustomLineItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteCustomLineItem().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteCustomLineItemOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteCustomLineItemRequest](src/models/delete-custom-line-item-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteCustomLineItem(request)`

- **OnSuccess**: <code>[DeleteCustomLineItemOutput](src/models/delete-custom-line-item-output.ts)</code>
- **OnError**: throws <code>[Operations.DeleteCustomLineItemError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteCustomLineItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteCustomLineItemOutput, Operations.DeleteCustomLineItemError&gt;</code>, with `result.value` of type <code>[DeleteCustomLineItemOutput](src/models/delete-custom-line-item-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePricingPlan(request?: Operations.DeletePricingPlanRequestParams, options?: RequestOptions): ApiPromise&lt;DeletePricingPlanOutput, Operations.DeletePricingPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a pricing plan. The pricing plan must not be associated with any billing groups to delete successfully.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deletePricingPlan();
  // TODO: Handle 'response' of type DeletePricingPlanOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeletePricingPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deletePricingPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePricingPlanOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeletePricingPlanRequest](src/models/delete-pricing-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deletePricingPlan(request)`

- **OnSuccess**: <code>[DeletePricingPlanOutput](src/models/delete-pricing-plan-output.ts)</code>
- **OnError**: throws <code>[Operations.DeletePricingPlanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deletePricingPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePricingPlanOutput, Operations.DeletePricingPlanError&gt;</code>, with `result.value` of type <code>[DeletePricingPlanOutput](src/models/delete-pricing-plan-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePricingRule(request?: Operations.DeletePricingRuleRequestParams, options?: RequestOptions): ApiPromise&lt;DeletePricingRuleOutput, Operations.DeletePricingRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the pricing rule that's identified by the input Amazon Resource Name (ARN).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deletePricingRule();
  // TODO: Handle 'response' of type DeletePricingRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeletePricingRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deletePricingRule().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePricingRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeletePricingRuleRequest](src/models/delete-pricing-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deletePricingRule(request)`

- **OnSuccess**: <code>[DeletePricingRuleOutput](src/models/delete-pricing-rule-output.ts)</code>
- **OnError**: throws <code>[Operations.DeletePricingRuleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deletePricingRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePricingRuleOutput, Operations.DeletePricingRuleError&gt;</code>, with `result.value` of type <code>[DeletePricingRuleOutput](src/models/delete-pricing-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteQueuedSavingsPlan(request?: Operations.DeleteQueuedSavingsPlanRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteQueuedSavingsPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the queued purchase for the specified Savings Plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteQueuedSavingsPlan();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteQueuedSavingsPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteQueuedSavingsPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteQueuedSavingsPlanRequest](src/models/delete-queued-savings-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteQueuedSavingsPlan(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteQueuedSavingsPlanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteQueuedSavingsPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteQueuedSavingsPlanError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSupplementalTaxRegistration(request?: Operations.DeleteSupplementalTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteSupplementalTaxRegistrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a supplemental tax registration for a single account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteSupplementalTaxRegistration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteSupplementalTaxRegistrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteSupplementalTaxRegistration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteSupplementalTaxRegistrationRequest](src/models/delete-supplemental-tax-registration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteSupplementalTaxRegistration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteSupplementalTaxRegistrationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteSupplementalTaxRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteSupplementalTaxRegistrationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTaxRegistration(request?: Operations.DeleteTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.DeleteTaxRegistrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes tax registration for a single account. This API operation can't be used to delete your tax registration in Brazil. Use the Payment preferences page in the Billing and Cost Management console instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteTaxRegistration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteTaxRegistrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deleteTaxRegistration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteTaxRegistrationRequest](src/models/delete-tax-registration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteTaxRegistration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.DeleteTaxRegistrationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteTaxRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.DeleteTaxRegistrationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBudgetActionHistories(request: Operations.DescribeBudgetActionHistoriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeBudgetActionHistoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a budget action history detail.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeBudgetActionHistories({
    xAmzTarget: XAmzTargetDescribeBudgetActionHistories.AwsBudgetServiceGatewayDescribeBudgetActionHistories,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeBudgetActionHistoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeBudgetActionHistories({
    xAmzTarget: XAmzTargetDescribeBudgetActionHistories.AwsBudgetServiceGatewayDescribeBudgetActionHistories,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBudgetActionHistories](src/models/xamz-target-describe-budget-action-histories.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeBudgetActionHistories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeBudgetActionHistoriesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeBudgetActionHistories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeBudgetActionHistoriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBudgetNotificationsForAccount(request: Operations.DescribeBudgetNotificationsForAccountRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeBudgetNotificationsForAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the budget names and notifications that are associated with an account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeBudgetNotificationsForAccount({
    xAmzTarget:
      XAmzTargetDescribeBudgetNotificationsForAccount.AwsBudgetServiceGatewayDescribeBudgetNotificationsForAccount,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeBudgetNotificationsForAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeBudgetNotificationsForAccount({
    xAmzTarget:
      XAmzTargetDescribeBudgetNotificationsForAccount.AwsBudgetServiceGatewayDescribeBudgetNotificationsForAccount,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBudgetNotificationsForAccount](src/models/xamz-target-describe-budget-notifications-for-account.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeBudgetNotificationsForAccount(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeBudgetNotificationsForAccountError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeBudgetNotificationsForAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeBudgetNotificationsForAccountError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBudgetPerformanceHistory(request: Operations.DescribeBudgetPerformanceHistoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeBudgetPerformanceHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the history for DAILY, MONTHLY, and QUARTERLY budgets. Budget history isn't available for ANNUAL budgets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeBudgetPerformanceHistory({
    xAmzTarget:
      XAmzTargetDescribeBudgetPerformanceHistory.AwsBudgetServiceGatewayDescribeBudgetPerformanceHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeBudgetPerformanceHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeBudgetPerformanceHistory({
    xAmzTarget:
      XAmzTargetDescribeBudgetPerformanceHistory.AwsBudgetServiceGatewayDescribeBudgetPerformanceHistory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeBudgetPerformanceHistory](src/models/xamz-target-describe-budget-performance-history.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeBudgetPerformanceHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeBudgetPerformanceHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeBudgetPerformanceHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeBudgetPerformanceHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSavingsPlanRates(request?: Operations.DescribeSavingsPlanRatesRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeSavingsPlanRatesResponse, Operations.DescribeSavingsPlanRatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the rates for a specific, existing Savings Plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeSavingsPlanRates();
  // TODO: Handle 'response' of type DescribeSavingsPlanRatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeSavingsPlanRatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeSavingsPlanRates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeSavingsPlanRatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeSavingsPlanRatesRequest](src/models/describe-savings-plan-rates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeSavingsPlanRates(request)`

- **OnSuccess**: <code>[DescribeSavingsPlanRatesResponse](src/models/describe-savings-plan-rates-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeSavingsPlanRatesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeSavingsPlanRates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeSavingsPlanRatesResponse, Operations.DescribeSavingsPlanRatesError&gt;</code>, with `result.value` of type <code>[DescribeSavingsPlanRatesResponse](src/models/describe-savings-plan-rates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSavingsPlans(request?: Operations.DescribeSavingsPlansRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeSavingsPlansResponse, Operations.DescribeSavingsPlansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified Savings Plans.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeSavingsPlans();
  // TODO: Handle 'response' of type DescribeSavingsPlansResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeSavingsPlansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeSavingsPlans().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeSavingsPlansResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeSavingsPlansRequest](src/models/describe-savings-plans-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeSavingsPlans(request)`

- **OnSuccess**: <code>[DescribeSavingsPlansResponse](src/models/describe-savings-plans-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeSavingsPlansError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeSavingsPlans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeSavingsPlansResponse, Operations.DescribeSavingsPlansError&gt;</code>, with `result.value` of type <code>[DescribeSavingsPlansResponse](src/models/describe-savings-plans-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSavingsPlansOfferingRates(request?: Operations.DescribeSavingsPlansOfferingRatesRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeSavingsPlansOfferingRatesResponse, Operations.DescribeSavingsPlansOfferingRatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the offering rates for Savings Plans you might want to purchase.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeSavingsPlansOfferingRates();
  // TODO: Handle 'response' of type DescribeSavingsPlansOfferingRatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeSavingsPlansOfferingRatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeSavingsPlansOfferingRates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeSavingsPlansOfferingRatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeSavingsPlansOfferingRatesRequest](src/models/describe-savings-plans-offering-rates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeSavingsPlansOfferingRates(request)`

- **OnSuccess**: <code>[DescribeSavingsPlansOfferingRatesResponse](src/models/describe-savings-plans-offering-rates-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeSavingsPlansOfferingRatesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeSavingsPlansOfferingRates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeSavingsPlansOfferingRatesResponse, Operations.DescribeSavingsPlansOfferingRatesError&gt;</code>, with `result.value` of type <code>[DescribeSavingsPlansOfferingRatesResponse](src/models/describe-savings-plans-offering-rates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSavingsPlansOfferings(request?: Operations.DescribeSavingsPlansOfferingsRequestParams, options?: RequestOptions): ApiPromise&lt;DescribeSavingsPlansOfferingsResponse, Operations.DescribeSavingsPlansOfferingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the offerings for the specified Savings Plans.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeSavingsPlansOfferings();
  // TODO: Handle 'response' of type DescribeSavingsPlansOfferingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeSavingsPlansOfferingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeSavingsPlansOfferings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeSavingsPlansOfferingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DescribeSavingsPlansOfferingsRequest](src/models/describe-savings-plans-offerings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeSavingsPlansOfferings(request)`

- **OnSuccess**: <code>[DescribeSavingsPlansOfferingsResponse](src/models/describe-savings-plans-offerings-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeSavingsPlansOfferingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeSavingsPlansOfferings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeSavingsPlansOfferingsResponse, Operations.DescribeSavingsPlansOfferingsError&gt;</code>, with `result.value` of type <code>[DescribeSavingsPlansOfferingsResponse](src/models/describe-savings-plans-offerings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeServices(request: Operations.DescribeServicesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeServicesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the metadata for one service or a list of the metadata for all services. Use this without a service code to get the service codes for all services. Use it with a service code, such as AmazonEC2, to get information specific to that service, such as the attribute names available for that service. For example, some of the attribute names available for EC2 are volumeType, maxIopsVolume, operation, locationType, and instanceCapacity10xlarge.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeServices({
    xAmzTarget: XAmzTargetDescribeServices.AwsPriceListServiceDescribeServices,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeServicesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeServices({ xAmzTarget: XAmzTargetDescribeServices.AwsPriceListServiceDescribeServices })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeServices](src/models/xamz-target-describe-services.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeServices(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeServicesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeServices(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeServicesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateAccounts(request?: Operations.DisassociateAccountsRequestParams, options?: RequestOptions): ApiPromise&lt;DisassociateAccountsOutput, Operations.DisassociateAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified list of account IDs from the given billing group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disassociateAccounts();
  // TODO: Handle 'response' of type DisassociateAccountsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociateAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.disassociateAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateAccountsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisassociateAccountsRequest](src/models/disassociate-accounts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociateAccounts(request)`

- **OnSuccess**: <code>[DisassociateAccountsOutput](src/models/disassociate-accounts-output.ts)</code>
- **OnError**: throws <code>[Operations.DisassociateAccountsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociateAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateAccountsOutput, Operations.DisassociateAccountsError&gt;</code>, with `result.value` of type <code>[DisassociateAccountsOutput](src/models/disassociate-accounts-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociatePricingRules(request?: Operations.DisassociatePricingRulesRequestParams, options?: RequestOptions): ApiPromise&lt;DisassociatePricingRulesOutput, Operations.DisassociatePricingRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a list of pricing rules from a pricing plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.disassociatePricingRules();
  // TODO: Handle 'response' of type DisassociatePricingRulesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.DisassociatePricingRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.disassociatePricingRules().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociatePricingRulesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisassociatePricingRulesRequest](src/models/disassociate-pricing-rules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.disassociatePricingRules(request)`

- **OnSuccess**: <code>[DisassociatePricingRulesOutput](src/models/disassociate-pricing-rules-output.ts)</code>
- **OnError**: throws <code>[Operations.DisassociatePricingRulesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.disassociatePricingRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociatePricingRulesOutput, Operations.DisassociatePricingRulesError&gt;</code>, with `result.value` of type <code>[DisassociatePricingRulesOutput](src/models/disassociate-pricing-rules-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountActivity(request: Operations.GetAccountActivityRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAccountActivityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a specific activity record that is available to the customer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccountActivity({
    xAmzTarget: XAmzTargetGetAccountActivity.AwsFreeTierServiceGetAccountActivity,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAccountActivityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAccountActivity({ xAmzTarget: XAmzTargetGetAccountActivity.AwsFreeTierServiceGetAccountActivity })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAccountActivity](src/models/xamz-target-get-account-activity.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccountActivity(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAccountActivityError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAccountActivity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAccountActivityError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccountPlanState(request: Operations.GetAccountPlanStateRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAccountPlanStateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This returns all of the information related to the state of the account plan related to Free Tier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAccountPlanState({
    xAmzTarget: XAmzTargetGetAccountPlanState.AwsFreeTierServiceGetAccountPlanState,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAccountPlanStateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAccountPlanState({ xAmzTarget: XAmzTargetGetAccountPlanState.AwsFreeTierServiceGetAccountPlanState })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAccountPlanState](src/models/xamz-target-get-account-plan-state.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAccountPlanState(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAccountPlanStateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAccountPlanState(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAccountPlanStateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApproximateUsageRecords(request: Operations.GetApproximateUsageRecordsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetApproximateUsageRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves estimated usage records for hourly granularity or resource-level data at daily granularity.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getApproximateUsageRecords({
    xAmzTarget: XAmzTargetGetApproximateUsageRecords.AwsInsightsIndexServiceGetApproximateUsageRecords,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetApproximateUsageRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getApproximateUsageRecords({
    xAmzTarget: XAmzTargetGetApproximateUsageRecords.AwsInsightsIndexServiceGetApproximateUsageRecords,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetApproximateUsageRecords](src/models/xamz-target-get-approximate-usage-records.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getApproximateUsageRecords(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetApproximateUsageRecordsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getApproximateUsageRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetApproximateUsageRecordsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAttributeValues(request: Operations.GetAttributeValuesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAttributeValuesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of attribute values. Attributes are similar to the details in a Price List API offer file. For a list of available attributes, see Offer File Definitions in the Billing and Cost Management User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAttributeValues({
    xAmzTarget: XAmzTargetGetAttributeValues.AwsPriceListServiceGetAttributeValues,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAttributeValuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAttributeValues({ xAmzTarget: XAmzTargetGetAttributeValues.AwsPriceListServiceGetAttributeValues })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAttributeValues](src/models/xamz-target-get-attribute-values.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAttributeValues(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAttributeValuesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAttributeValues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAttributeValuesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBillingGroupCostReport(request?: Operations.GetBillingGroupCostReportRequestParams, options?: RequestOptions): ApiPromise&lt;GetBillingGroupCostReportOutput, Operations.GetBillingGroupCostReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the margin summary report, which includes the Amazon Web Services cost and charged amount (pro forma cost) by Amazon Web Services service for a specific billing group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getBillingGroupCostReport();
  // TODO: Handle 'response' of type GetBillingGroupCostReportOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetBillingGroupCostReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getBillingGroupCostReport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBillingGroupCostReportOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetBillingGroupCostReportRequest](src/models/get-billing-group-cost-report-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getBillingGroupCostReport(request)`

- **OnSuccess**: <code>[GetBillingGroupCostReportOutput](src/models/get-billing-group-cost-report-output.ts)</code>
- **OnError**: throws <code>[Operations.GetBillingGroupCostReportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getBillingGroupCostReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBillingGroupCostReportOutput, Operations.GetBillingGroupCostReportError&gt;</code>, with `result.value` of type <code>[GetBillingGroupCostReportOutput](src/models/get-billing-group-cost-report-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBillingPreferences(request: Operations.GetBillingPreferencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetBillingPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves billing preferences for the specified feature. Each feature controls a distinct billing capability: which accounts can share Reserved Instances or credits, whether billing alerts are enabled, the historical record of sharing changes, and per-credit options.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getBillingPreferences({
    xAmzTarget: XAmzTargetGetBillingPreferences.AwsBillingGetBillingPreferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetBillingPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getBillingPreferences({ xAmzTarget: XAmzTargetGetBillingPreferences.AwsBillingGetBillingPreferences })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetBillingPreferences](src/models/xamz-target-get-billing-preferences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getBillingPreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetBillingPreferencesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getBillingPreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetBillingPreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBillingTransferPreference(request?: Operations.GetBillingTransferPreferenceRequestParams, options?: RequestOptions): ApiPromise&lt;GetBillingTransferPreferenceOutput, Operations.GetBillingTransferPreferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the auto billing group creation preference for a billing transfer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getBillingTransferPreference();
  // TODO: Handle 'response' of type GetBillingTransferPreferenceOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetBillingTransferPreferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getBillingTransferPreference().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBillingTransferPreferenceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetBillingTransferPreferenceRequest](src/models/get-billing-transfer-preference-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getBillingTransferPreference(request)`

- **OnSuccess**: <code>[GetBillingTransferPreferenceOutput](src/models/get-billing-transfer-preference-output.ts)</code>
- **OnError**: throws <code>[Operations.GetBillingTransferPreferenceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getBillingTransferPreference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBillingTransferPreferenceOutput, Operations.GetBillingTransferPreferenceError&gt;</code>, with `result.value` of type <code>[GetBillingTransferPreferenceOutput](src/models/get-billing-transfer-preference-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCommitmentPurchaseAnalysis(request: Operations.GetCommitmentPurchaseAnalysisRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCommitmentPurchaseAnalysisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a commitment purchase analysis result based on the AnalysisId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCommitmentPurchaseAnalysis({
    xAmzTarget: XAmzTargetGetCommitmentPurchaseAnalysis.AwsInsightsIndexServiceGetCommitmentPurchaseAnalysis,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCommitmentPurchaseAnalysisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCommitmentPurchaseAnalysis({
    xAmzTarget: XAmzTargetGetCommitmentPurchaseAnalysis.AwsInsightsIndexServiceGetCommitmentPurchaseAnalysis,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCommitmentPurchaseAnalysis](src/models/xamz-target-get-commitment-purchase-analysis.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCommitmentPurchaseAnalysis(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCommitmentPurchaseAnalysisError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCommitmentPurchaseAnalysis(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCommitmentPurchaseAnalysisError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContractInformation(request: Operations.GetContractInformationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetContractInformationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific private pricing contract, including its term (duration), eligible payer accounts, investment accounts, and legal entities. This operation is read-only.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getContractInformation({
    xAmzTarget: XAmzTargetGetContractInformation.AwsBillingGetContractInformation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetContractInformationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getContractInformation({ xAmzTarget: XAmzTargetGetContractInformation.AwsBillingGetContractInformation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContractInformation](src/models/xamz-target-get-contract-information.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getContractInformation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetContractInformationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getContractInformation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetContractInformationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCostAndUsageComparisons(request: Operations.GetCostAndUsageComparisonsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCostAndUsageComparisonsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves cost and usage comparisons for your account between two periods within the last 13 months. If you have enabled multi-year data at monthly granularity, you can go back up to 38 months.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCostAndUsageComparisons({
    xAmzTarget: XAmzTargetGetCostAndUsageComparisons.AwsInsightsIndexServiceGetCostAndUsageComparisons,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCostAndUsageComparisonsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCostAndUsageComparisons({
    xAmzTarget: XAmzTargetGetCostAndUsageComparisons.AwsInsightsIndexServiceGetCostAndUsageComparisons,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCostAndUsageComparisons](src/models/xamz-target-get-cost-and-usage-comparisons.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCostAndUsageComparisons(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCostAndUsageComparisonsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCostAndUsageComparisons(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCostAndUsageComparisonsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCostComparisonDrivers(request: Operations.GetCostComparisonDriversRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCostComparisonDriversError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves key factors driving cost changes between two time periods within the last 13 months, such as usage changes, discount changes, and commitment-based savings. If you have enabled multi-year data at monthly granularity, you can go back up to 38 months.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCostComparisonDrivers({
    xAmzTarget: XAmzTargetGetCostComparisonDrivers.AwsInsightsIndexServiceGetCostComparisonDrivers,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCostComparisonDriversError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCostComparisonDrivers({
    xAmzTarget: XAmzTargetGetCostComparisonDrivers.AwsInsightsIndexServiceGetCostComparisonDrivers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCostComparisonDrivers](src/models/xamz-target-get-cost-comparison-drivers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCostComparisonDrivers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCostComparisonDriversError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCostComparisonDrivers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCostComparisonDriversError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCreditAllocationHistory(request: Operations.GetCreditAllocationHistoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCreditAllocationHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the per-billing-month allocation history for credits applied to an Amazon Web Services account's bills. Traverses the consolidated billing family to capture cross-account credit applications. Supports pagination and optional filtering to a single credit.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCreditAllocationHistory({
    xAmzTarget: XAmzTargetGetCreditAllocationHistory.AwsBillingGetCreditAllocationHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCreditAllocationHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCreditAllocationHistory({
    xAmzTarget: XAmzTargetGetCreditAllocationHistory.AwsBillingGetCreditAllocationHistory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCreditAllocationHistory](src/models/xamz-target-get-credit-allocation-history.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCreditAllocationHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCreditAllocationHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCreditAllocationHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCreditAllocationHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCredits(request: Operations.GetCreditsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetCreditsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the list of Amazon Web Services account credits for the specified account. Each credit includes its identifier, type, monetary amounts, applicable products, expiration, sharing configuration, and current enabled status. When the caller is the management account of a consolidated billing family and payerAccountFlag is true, the response aggregates credits across the entire family. Otherwise, the response includes only credits owned by the account specified in accountId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getCredits({ xAmzTarget: XAmzTargetGetCredits.AwsBillingGetCredits });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCreditsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getCredits({ xAmzTarget: XAmzTargetGetCredits.AwsBillingGetCredits })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetCredits](src/models/xamz-target-get-credits.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCredits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetCreditsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCredits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetCreditsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnterpriseSupportChargeSummary(request: Operations.GetEnterpriseSupportChargeSummaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetEnterpriseSupportChargeSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a summary of Enterprise Support data aggregated across all accounts in the Enterprise Support profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getEnterpriseSupportChargeSummary({
    xAmzTarget: XAmzTargetGetEnterpriseSupportChargeSummary.AwsBillingGetEnterpriseSupportChargeSummary,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEnterpriseSupportChargeSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEnterpriseSupportChargeSummary({
    xAmzTarget: XAmzTargetGetEnterpriseSupportChargeSummary.AwsBillingGetEnterpriseSupportChargeSummary,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEnterpriseSupportChargeSummary](src/models/xamz-target-get-enterprise-support-charge-summary.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEnterpriseSupportChargeSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetEnterpriseSupportChargeSummaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEnterpriseSupportChargeSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetEnterpriseSupportChargeSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnterpriseSupportContractDetails(request: Operations.GetEnterpriseSupportContractDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetEnterpriseSupportContractDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Enterprise Support contract details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getEnterpriseSupportContractDetails({
    xAmzTarget: XAmzTargetGetEnterpriseSupportContractDetails.AwsBillingGetEnterpriseSupportContractDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetEnterpriseSupportContractDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getEnterpriseSupportContractDetails({
    xAmzTarget: XAmzTargetGetEnterpriseSupportContractDetails.AwsBillingGetEnterpriseSupportContractDetails,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetEnterpriseSupportContractDetails](src/models/xamz-target-get-enterprise-support-contract-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getEnterpriseSupportContractDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetEnterpriseSupportContractDetailsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getEnterpriseSupportContractDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetEnterpriseSupportContractDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExecution(request: Operations.GetExecutionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Exports data based on the source data update.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getExecution({
    xAmzTarget: XAmzTargetGetExecution.AwsBillingAndCostManagementDataExportsGetExecution,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getExecution({ xAmzTarget: XAmzTargetGetExecution.AwsBillingAndCostManagementDataExportsGetExecution })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetExecution](src/models/xamz-target-get-execution.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getExecution(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetExecutionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetExecutionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFreeTierUsage(request: Operations.GetFreeTierUsageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetFreeTierUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all Free Tier usage objects that match your filters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getFreeTierUsage({
    xAmzTarget: XAmzTargetGetFreeTierUsage.AwsFreeTierServiceGetFreeTierUsage,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetFreeTierUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getFreeTierUsage({ xAmzTarget: XAmzTargetGetFreeTierUsage.AwsFreeTierServiceGetFreeTierUsage })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetFreeTierUsage](src/models/xamz-target-get-free-tier-usage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getFreeTierUsage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetFreeTierUsageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getFreeTierUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetFreeTierUsageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInvoicePdf(request: Operations.GetInvoicePdfRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetInvoicePdfError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a URL to download the invoice document and supplemental documents associated with an invoice. The URLs are pre-signed and have expiration time. For special cases like Brazil, where Amazon Web Services generated invoice identifiers and government provided identifiers do not match, use the Amazon Web Services generated invoice identifier when making API requests. To grant IAM permission to use this operation, the caller needs the invoicing:GetInvoicePDF policy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getInvoicePdf({ xAmzTarget: XAmzTargetGetInvoicePdf.InvoicingGetInvoicePdf });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetInvoicePdfError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getInvoicePdf({ xAmzTarget: XAmzTargetGetInvoicePdf.InvoicingGetInvoicePdf })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetInvoicePdf](src/models/xamz-target-get-invoice-pdf.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getInvoicePdf(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetInvoicePdfError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getInvoicePdf(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetInvoicePdfError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPreferences(request: Operations.GetPreferencesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a set of preferences for an account in order to add account-specific preferences into the service. These preferences impact how the savings associated with recommendations are presented—estimated savings after discounts or estimated savings before discounts, for example.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getPreferences({
    xAmzTarget: XAmzTargetGetPreferences.CostOptimizationHubServiceGetPreferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPreferences({ xAmzTarget: XAmzTargetGetPreferences.CostOptimizationHubServiceGetPreferences })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPreferences](src/models/xamz-target-get-preferences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetPreferencesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetPreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPriceListFileUrl(request: Operations.GetPriceListFileUrlRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetPriceListFileUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the Amazon Web Services Service Terms (Section 1.10). This returns the URL that you can retrieve your Price List file from. This URL is based on the PriceListArn and FileFormat that you retrieve from the ListPriceLists response.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getPriceListFileUrl({
    xAmzTarget: XAmzTargetGetPriceListFileUrl.AwsPriceListServiceGetPriceListFileUrl,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPriceListFileUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPriceListFileUrl({ xAmzTarget: XAmzTargetGetPriceListFileUrl.AwsPriceListServiceGetPriceListFileUrl })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetPriceListFileUrl](src/models/xamz-target-get-price-list-file-url.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPriceListFileUrl(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetPriceListFileUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPriceListFileUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetPriceListFileUrlError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProducts(request: Operations.GetProductsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetProductsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of all products that match the filter criteria.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getProducts({ xAmzTarget: XAmzTargetGetProducts.AwsPriceListServiceGetProducts });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetProductsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getProducts({ xAmzTarget: XAmzTargetGetProducts.AwsPriceListServiceGetProducts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetProducts](src/models/xamz-target-get-products.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getProducts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetProductsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getProducts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetProductsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReservationCoverage(request: Operations.GetReservationCoverageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetReservationCoverageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the reservation coverage for your account, which you can use to see how much of your Amazon Elastic Compute Cloud, Amazon ElastiCache, Amazon Relational Database Service, or Amazon Redshift usage is covered by a reservation. An organization's management account can see the coverage of the associated member accounts. This supports dimensions, cost categories, and nested expressions. For any time period, you can filter data about reservation usage by the following dimensions: AZ CACHE_ENGINE DATABASE_ENGINE DEPLOYMENT_OPTION INSTANCE_TYPE LINKED_ACCOUNT OPERATING_SYSTEM PLATFORM REGION SERVICE TAG TENANCY To determine valid values for a dimension, use the GetDimensionValues operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getReservationCoverage({
    xAmzTarget: XAmzTargetGetReservationCoverage.AwsInsightsIndexServiceGetReservationCoverage,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetReservationCoverageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getReservationCoverage({
    xAmzTarget: XAmzTargetGetReservationCoverage.AwsInsightsIndexServiceGetReservationCoverage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetReservationCoverage](src/models/xamz-target-get-reservation-coverage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getReservationCoverage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetReservationCoverageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getReservationCoverage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetReservationCoverageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReservationUtilization(request: Operations.GetReservationUtilizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetReservationUtilizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the reservation utilization for your account. Management account in an organization have access to member accounts. You can filter data by dimensions in a time period. You can use GetDimensionValues to determine the possible dimension values. Currently, you can group only by SUBSCRIPTION_ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getReservationUtilization({
    xAmzTarget: XAmzTargetGetReservationUtilization.AwsInsightsIndexServiceGetReservationUtilization,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetReservationUtilizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getReservationUtilization({
    xAmzTarget: XAmzTargetGetReservationUtilization.AwsInsightsIndexServiceGetReservationUtilization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetReservationUtilization](src/models/xamz-target-get-reservation-utilization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getReservationUtilization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetReservationUtilizationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getReservationUtilization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetReservationUtilizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getResourcePolicy(request: Operations.GetResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the resource-based policy document attached to the resource in JSON format.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getResourcePolicy({
    xAmzTarget: XAmzTargetGetResourcePolicy.AwsBillingGetResourcePolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getResourcePolicy({ xAmzTarget: XAmzTargetGetResourcePolicy.AwsBillingGetResourcePolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetResourcePolicy](src/models/xamz-target-get-resource-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getResourcePolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetResourcePolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetResourcePolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSavingsPlanPurchaseRecommendationDetails(request: Operations.GetSavingsPlanPurchaseRecommendationDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetSavingsPlanPurchaseRecommendationDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details for a Savings Plan recommendation. These details include the hourly data-points that construct the cost, coverage, and utilization charts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getSavingsPlanPurchaseRecommendationDetails({
    xAmzTarget:
      XAmzTargetGetSavingsPlanPurchaseRecommendationDetails.AwsInsightsIndexServiceGetSavingsPlanPurchaseRecommendationDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSavingsPlanPurchaseRecommendationDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSavingsPlanPurchaseRecommendationDetails({
    xAmzTarget:
      XAmzTargetGetSavingsPlanPurchaseRecommendationDetails.AwsInsightsIndexServiceGetSavingsPlanPurchaseRecommendationDetails,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSavingsPlanPurchaseRecommendationDetails](src/models/xamz-target-get-savings-plan-purchase-recommendation-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSavingsPlanPurchaseRecommendationDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetSavingsPlanPurchaseRecommendationDetailsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSavingsPlanPurchaseRecommendationDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetSavingsPlanPurchaseRecommendationDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSavingsPlansCoverage(request: Operations.GetSavingsPlansCoverageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetSavingsPlansCoverageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the Savings Plans covered for your account. This enables you to see how much of your cost is covered by a Savings Plan. An organization’s management account can see the coverage of the associated member accounts. This supports dimensions, cost categories, and nested expressions. For any time period, you can filter data for Savings Plans usage with the following dimensions: LINKED_ACCOUNT REGION SERVICE INSTANCE_FAMILY To determine valid values for a dimension, use the GetDimensionValues operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getSavingsPlansCoverage({
    xAmzTarget: XAmzTargetGetSavingsPlansCoverage.AwsInsightsIndexServiceGetSavingsPlansCoverage,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSavingsPlansCoverageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSavingsPlansCoverage({
    xAmzTarget: XAmzTargetGetSavingsPlansCoverage.AwsInsightsIndexServiceGetSavingsPlansCoverage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSavingsPlansCoverage](src/models/xamz-target-get-savings-plans-coverage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSavingsPlansCoverage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetSavingsPlansCoverageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSavingsPlansCoverage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetSavingsPlansCoverageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSavingsPlansUtilization(request: Operations.GetSavingsPlansUtilizationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetSavingsPlansUtilizationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the Savings Plans utilization for your account across date ranges with daily or monthly granularity. Management account in an organization have access to member accounts. You can use GetDimensionValues in SAVINGS_PLANS to determine the possible dimension values. You can't group by any dimension values for GetSavingsPlansUtilization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getSavingsPlansUtilization({
    xAmzTarget: XAmzTargetGetSavingsPlansUtilization.AwsInsightsIndexServiceGetSavingsPlansUtilization,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSavingsPlansUtilizationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSavingsPlansUtilization({
    xAmzTarget: XAmzTargetGetSavingsPlansUtilization.AwsInsightsIndexServiceGetSavingsPlansUtilization,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSavingsPlansUtilization](src/models/xamz-target-get-savings-plans-utilization.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSavingsPlansUtilization(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetSavingsPlansUtilizationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSavingsPlansUtilization(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetSavingsPlansUtilizationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSavingsPlansUtilizationDetails(request: Operations.GetSavingsPlansUtilizationDetailsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetSavingsPlansUtilizationDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves attribute data along with aggregate utilization and savings data for a given time period. This doesn't support granular or grouped data (daily/monthly) in response. You can't retrieve data by dates in a single response similar to GetSavingsPlanUtilization, but you have the option to make multiple calls to GetSavingsPlanUtilizationDetails by providing individual dates. You can use GetDimensionValues in SAVINGS_PLANS to determine the possible dimension values. GetSavingsPlanUtilizationDetails internally groups data by SavingsPlansArn.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getSavingsPlansUtilizationDetails({
    xAmzTarget:
      XAmzTargetGetSavingsPlansUtilizationDetails.AwsInsightsIndexServiceGetSavingsPlansUtilizationDetails,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSavingsPlansUtilizationDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSavingsPlansUtilizationDetails({
    xAmzTarget:
      XAmzTargetGetSavingsPlansUtilizationDetails.AwsInsightsIndexServiceGetSavingsPlansUtilizationDetails,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSavingsPlansUtilizationDetails](src/models/xamz-target-get-savings-plans-utilization-details.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSavingsPlansUtilizationDetails(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetSavingsPlansUtilizationDetailsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSavingsPlansUtilizationDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetSavingsPlansUtilizationDetailsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTable(request: Operations.GetTableRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the metadata for the specified table and table properties. This includes the list of columns in the table schema, their data types, and column descriptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTable({
    xAmzTarget: XAmzTargetGetTable.AwsBillingAndCostManagementDataExportsGetTable,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTable({ xAmzTarget: XAmzTargetGetTable.AwsBillingAndCostManagementDataExportsGetTable })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTable](src/models/xamz-target-get-table.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTable(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTableError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTableError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTaxExemptionTypes(options?: RequestOptions): ApiPromise&lt;GetTaxExemptionTypesResponse, Operations.GetTaxExemptionTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get supported tax exemption types. The IAM action is tax:GetExemptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getTaxExemptionTypes();
  // TODO: Handle 'response' of type GetTaxExemptionTypesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTaxExemptionTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getTaxExemptionTypes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTaxExemptionTypesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTaxExemptionTypes()`

- **OnSuccess**: <code>[GetTaxExemptionTypesResponse](src/models/get-tax-exemption-types-response.ts)</code>
- **OnError**: throws <code>[Operations.GetTaxExemptionTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTaxExemptionTypes().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTaxExemptionTypesResponse, Operations.GetTaxExemptionTypesError&gt;</code>, with `result.value` of type <code>[GetTaxExemptionTypesResponse](src/models/get-tax-exemption-types-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTaxInheritance(options?: RequestOptions): ApiPromise&lt;GetTaxInheritanceResponse, Operations.GetTaxInheritanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The get account tax inheritance status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getTaxInheritance();
  // TODO: Handle 'response' of type GetTaxInheritanceResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTaxInheritanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getTaxInheritance().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTaxInheritanceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTaxInheritance()`

- **OnSuccess**: <code>[GetTaxInheritanceResponse](src/models/get-tax-inheritance-response.ts)</code>
- **OnError**: throws <code>[Operations.GetTaxInheritanceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTaxInheritance().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTaxInheritanceResponse, Operations.GetTaxInheritanceError&gt;</code>, with `result.value` of type <code>[GetTaxInheritanceResponse](src/models/get-tax-inheritance-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTaxRegistration(request?: Operations.GetTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;GetTaxRegistrationResponse, Operations.GetTaxRegistrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves tax registration for a single account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getTaxRegistration();
  // TODO: Handle 'response' of type GetTaxRegistrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTaxRegistrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getTaxRegistration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTaxRegistrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetTaxRegistrationRequest](src/models/get-tax-registration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTaxRegistration(request)`

- **OnSuccess**: <code>[GetTaxRegistrationResponse](src/models/get-tax-registration-response.ts)</code>
- **OnError**: throws <code>[Operations.GetTaxRegistrationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTaxRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTaxRegistrationResponse, Operations.GetTaxRegistrationError&gt;</code>, with `result.value` of type <code>[GetTaxRegistrationResponse](src/models/get-tax-registration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTaxRegistrationDocument(request?: Operations.GetTaxRegistrationDocumentRequestParams, options?: RequestOptions): ApiPromise&lt;GetTaxRegistrationDocumentResponse, Operations.GetTaxRegistrationDocumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Downloads your tax documents to the Amazon S3 bucket that you specify in your request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getTaxRegistrationDocument();
  // TODO: Handle 'response' of type GetTaxRegistrationDocumentResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTaxRegistrationDocumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getTaxRegistrationDocument().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTaxRegistrationDocumentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetTaxRegistrationDocumentRequest](src/models/get-tax-registration-document-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTaxRegistrationDocument(request)`

- **OnSuccess**: <code>[GetTaxRegistrationDocumentResponse](src/models/get-tax-registration-document-response.ts)</code>
- **OnError**: throws <code>[Operations.GetTaxRegistrationDocumentError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTaxRegistrationDocument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTaxRegistrationDocumentResponse, Operations.GetTaxRegistrationDocumentError&gt;</code>, with `result.value` of type <code>[GetTaxRegistrationDocumentResponse](src/models/get-tax-registration-document-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountActivities(request: Operations.ListAccountActivitiesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAccountActivitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of activities that are available. This operation supports pagination and filtering by status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAccountActivities({
    xAmzTarget: XAmzTargetListAccountActivities.AwsFreeTierServiceListAccountActivities,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAccountActivitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAccountActivities({
    xAmzTarget: XAmzTargetListAccountActivities.AwsFreeTierServiceListAccountActivities,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAccountActivities](src/models/xamz-target-list-account-activities.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAccountActivities(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAccountActivitiesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAccountActivities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAccountActivitiesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccountAssociations(request?: Operations.ListAccountAssociationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListAccountAssociationsOutput, Operations.ListAccountAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This is a paginated call to list linked accounts that are linked to the payer account for the specified time period. If no information is provided, the current billing period is used. The response will optionally include the billing group that's associated with the linked account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAccountAssociations();
  // TODO: Handle 'response' of type ListAccountAssociationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAccountAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listAccountAssociations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccountAssociationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListAccountAssociationsRequest](src/models/list-account-associations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAccountAssociations(request)`

- **OnSuccess**: <code>[ListAccountAssociationsOutput](src/models/list-account-associations-output.ts)</code>
- **OnError**: throws <code>[Operations.ListAccountAssociationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAccountAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccountAssociationsOutput, Operations.ListAccountAssociationsError&gt;</code>, with `result.value` of type <code>[ListAccountAssociationsOutput](src/models/list-account-associations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillEstimateCommitments(request: Operations.ListBillEstimateCommitmentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListBillEstimateCommitmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the commitments associated with a bill estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listBillEstimateCommitments({
    xAmzTarget: XAmzTargetListBillEstimateCommitments.AwsbcmPricingCalculatorListBillEstimateCommitments,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBillEstimateCommitmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBillEstimateCommitments({
    xAmzTarget: XAmzTargetListBillEstimateCommitments.AwsbcmPricingCalculatorListBillEstimateCommitments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillEstimateCommitments](src/models/xamz-target-list-bill-estimate-commitments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBillEstimateCommitments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListBillEstimateCommitmentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBillEstimateCommitments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListBillEstimateCommitmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillEstimateInputCommitmentModifications(request: Operations.ListBillEstimateInputCommitmentModificationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListBillEstimateInputCommitmentModificationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the input commitment modifications associated with a bill estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listBillEstimateInputCommitmentModifications({
    xAmzTarget:
      XAmzTargetListBillEstimateInputCommitmentModifications.AwsbcmPricingCalculatorListBillEstimateInputCommitmentModifications,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBillEstimateInputCommitmentModificationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBillEstimateInputCommitmentModifications({
    xAmzTarget:
      XAmzTargetListBillEstimateInputCommitmentModifications.AwsbcmPricingCalculatorListBillEstimateInputCommitmentModifications,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillEstimateInputCommitmentModifications](src/models/xamz-target-list-bill-estimate-input-commitment-modifications.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBillEstimateInputCommitmentModifications(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListBillEstimateInputCommitmentModificationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBillEstimateInputCommitmentModifications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListBillEstimateInputCommitmentModificationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillEstimateInputUsageModifications(request: Operations.ListBillEstimateInputUsageModificationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListBillEstimateInputUsageModificationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the input usage modifications associated with a bill estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listBillEstimateInputUsageModifications({
    xAmzTarget:
      XAmzTargetListBillEstimateInputUsageModifications.AwsbcmPricingCalculatorListBillEstimateInputUsageModifications,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBillEstimateInputUsageModificationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBillEstimateInputUsageModifications({
    xAmzTarget:
      XAmzTargetListBillEstimateInputUsageModifications.AwsbcmPricingCalculatorListBillEstimateInputUsageModifications,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillEstimateInputUsageModifications](src/models/xamz-target-list-bill-estimate-input-usage-modifications.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBillEstimateInputUsageModifications(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListBillEstimateInputUsageModificationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBillEstimateInputUsageModifications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListBillEstimateInputUsageModificationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillEstimateLineItems(request: Operations.ListBillEstimateLineItemsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListBillEstimateLineItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the line items associated with a bill estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listBillEstimateLineItems({
    xAmzTarget: XAmzTargetListBillEstimateLineItems.AwsbcmPricingCalculatorListBillEstimateLineItems,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBillEstimateLineItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBillEstimateLineItems({
    xAmzTarget: XAmzTargetListBillEstimateLineItems.AwsbcmPricingCalculatorListBillEstimateLineItems,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillEstimateLineItems](src/models/xamz-target-list-bill-estimate-line-items.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBillEstimateLineItems(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListBillEstimateLineItemsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBillEstimateLineItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListBillEstimateLineItemsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillingGroupCostReports(request?: Operations.ListBillingGroupCostReportsRequestParams, options?: RequestOptions): ApiPromise&lt;ListBillingGroupCostReportsOutput, Operations.ListBillingGroupCostReportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A paginated call to retrieve a summary report of actual Amazon Web Services charges and the calculated Amazon Web Services charges based on the associated pricing plan of a billing group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listBillingGroupCostReports();
  // TODO: Handle 'response' of type ListBillingGroupCostReportsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBillingGroupCostReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listBillingGroupCostReports().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBillingGroupCostReportsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListBillingGroupCostReportsRequest](src/models/list-billing-group-cost-reports-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBillingGroupCostReports(request)`

- **OnSuccess**: <code>[ListBillingGroupCostReportsOutput](src/models/list-billing-group-cost-reports-output.ts)</code>
- **OnError**: throws <code>[Operations.ListBillingGroupCostReportsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBillingGroupCostReports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBillingGroupCostReportsOutput, Operations.ListBillingGroupCostReportsError&gt;</code>, with `result.value` of type <code>[ListBillingGroupCostReportsOutput](src/models/list-billing-group-cost-reports-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillingGroups(request?: Operations.ListBillingGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;ListBillingGroupsOutput, Operations.ListBillingGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A paginated call to retrieve a list of billing groups for the given billing period. If you don't provide a billing group, the current billing period is used.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listBillingGroups();
  // TODO: Handle 'response' of type ListBillingGroupsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBillingGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listBillingGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBillingGroupsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListBillingGroupsRequest](src/models/list-billing-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBillingGroups(request)`

- **OnSuccess**: <code>[ListBillingGroupsOutput](src/models/list-billing-groups-output.ts)</code>
- **OnError**: throws <code>[Operations.ListBillingGroupsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBillingGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBillingGroupsOutput, Operations.ListBillingGroupsError&gt;</code>, with `result.value` of type <code>[ListBillingGroupsOutput](src/models/list-billing-groups-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBillingViewSegments(request: Operations.ListBillingViewSegmentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListBillingViewSegmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the segments of a billing view over a given time period. Each segment identifies the billing domain (PRO_FORMA or BILLABLE) and the account relationships that apply during its time range. If you don't provide an arn, the response includes segments for the caller's PRIMARY billing view. If a mid-period change occurs, the response includes multiple segments, each with its own time range. The response omits hidden segments, so the segments it returns might not cover the entire requested time period.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listBillingViewSegments({
    xAmzTarget: XAmzTargetListBillingViewSegments.AwsBillingListBillingViewSegments,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBillingViewSegmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBillingViewSegments({
    xAmzTarget: XAmzTargetListBillingViewSegments.AwsBillingListBillingViewSegments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBillingViewSegments](src/models/xamz-target-list-billing-view-segments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBillingViewSegments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListBillingViewSegmentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBillingViewSegments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListBillingViewSegmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBusinessSupportAccountCharges(request: Operations.ListBusinessSupportAccountChargesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListBusinessSupportAccountChargesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Business Support charges broken down at the linked account level for a given billing month.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listBusinessSupportAccountCharges({
    xAmzTarget: XAmzTargetListBusinessSupportAccountCharges.AwsBillingListBusinessSupportAccountCharges,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBusinessSupportAccountChargesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBusinessSupportAccountCharges({
    xAmzTarget: XAmzTargetListBusinessSupportAccountCharges.AwsBillingListBusinessSupportAccountCharges,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBusinessSupportAccountCharges](src/models/xamz-target-list-business-support-account-charges.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBusinessSupportAccountCharges(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListBusinessSupportAccountChargesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBusinessSupportAccountCharges(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListBusinessSupportAccountChargesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBusinessSupportSubscriptionHistory(request: Operations.ListBusinessSupportSubscriptionHistoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListBusinessSupportSubscriptionHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the history of Business Support subscription contracts across accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listBusinessSupportSubscriptionHistory({
    xAmzTarget:
      XAmzTargetListBusinessSupportSubscriptionHistory.AwsBillingListBusinessSupportSubscriptionHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBusinessSupportSubscriptionHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBusinessSupportSubscriptionHistory({
    xAmzTarget:
      XAmzTargetListBusinessSupportSubscriptionHistory.AwsBillingListBusinessSupportSubscriptionHistory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListBusinessSupportSubscriptionHistory](src/models/xamz-target-list-business-support-subscription-history.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBusinessSupportSubscriptionHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListBusinessSupportSubscriptionHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBusinessSupportSubscriptionHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListBusinessSupportSubscriptionHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCommitmentPurchaseAnalyses(request: Operations.ListCommitmentPurchaseAnalysesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListCommitmentPurchaseAnalysesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the commitment purchase analyses for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listCommitmentPurchaseAnalyses({
    xAmzTarget:
      XAmzTargetListCommitmentPurchaseAnalyses.AwsInsightsIndexServiceListCommitmentPurchaseAnalyses,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCommitmentPurchaseAnalysesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listCommitmentPurchaseAnalyses({
    xAmzTarget:
      XAmzTargetListCommitmentPurchaseAnalyses.AwsInsightsIndexServiceListCommitmentPurchaseAnalyses,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCommitmentPurchaseAnalyses](src/models/xamz-target-list-commitment-purchase-analyses.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCommitmentPurchaseAnalyses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListCommitmentPurchaseAnalysesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCommitmentPurchaseAnalyses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListCommitmentPurchaseAnalysesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContractualInvestmentSummaries(request: Operations.ListContractualInvestmentSummariesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListContractualInvestmentSummariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the investment summaries within a specific private pricing contract. This operation is read-only and paginated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listContractualInvestmentSummaries({
    xAmzTarget: XAmzTargetListContractualInvestmentSummaries.AwsBillingListContractualInvestmentSummaries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListContractualInvestmentSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listContractualInvestmentSummaries({
    xAmzTarget: XAmzTargetListContractualInvestmentSummaries.AwsBillingListContractualInvestmentSummaries,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContractualInvestmentSummaries](src/models/xamz-target-list-contractual-investment-summaries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listContractualInvestmentSummaries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListContractualInvestmentSummariesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listContractualInvestmentSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListContractualInvestmentSummariesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContractualInvestments(request: Operations.ListContractualInvestmentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListContractualInvestmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the investments within a specific investment summary. This operation is read-only and paginated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listContractualInvestments({
    xAmzTarget: XAmzTargetListContractualInvestments.AwsBillingListContractualInvestments,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListContractualInvestmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listContractualInvestments({
    xAmzTarget: XAmzTargetListContractualInvestments.AwsBillingListContractualInvestments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContractualInvestments](src/models/xamz-target-list-contractual-investments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listContractualInvestments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListContractualInvestmentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listContractualInvestments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListContractualInvestmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCostAllocationTagBackfillHistory(request: Operations.ListCostAllocationTagBackfillHistoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListCostAllocationTagBackfillHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of your historical cost allocation tag backfill requests.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listCostAllocationTagBackfillHistory({
    xAmzTarget:
      XAmzTargetListCostAllocationTagBackfillHistory.AwsInsightsIndexServiceListCostAllocationTagBackfillHistory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCostAllocationTagBackfillHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listCostAllocationTagBackfillHistory({
    xAmzTarget:
      XAmzTargetListCostAllocationTagBackfillHistory.AwsInsightsIndexServiceListCostAllocationTagBackfillHistory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCostAllocationTagBackfillHistory](src/models/xamz-target-list-cost-allocation-tag-backfill-history.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCostAllocationTagBackfillHistory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListCostAllocationTagBackfillHistoryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCostAllocationTagBackfillHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListCostAllocationTagBackfillHistoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCostCategoryResourceAssociations(request: Operations.ListCostCategoryResourceAssociationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListCostCategoryResourceAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns resource associations of all cost categories defined in the account. You have the option to use CostCategoryArn to get the association for a specific cost category. ListCostCategoryResourceAssociations supports pagination. The request can have a MaxResults range up to 100.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listCostCategoryResourceAssociations({
    xAmzTarget:
      XAmzTargetListCostCategoryResourceAssociations.AwsInsightsIndexServiceListCostCategoryResourceAssociations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCostCategoryResourceAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listCostCategoryResourceAssociations({
    xAmzTarget:
      XAmzTargetListCostCategoryResourceAssociations.AwsInsightsIndexServiceListCostCategoryResourceAssociations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCostCategoryResourceAssociations](src/models/xamz-target-list-cost-category-resource-associations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCostCategoryResourceAssociations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListCostCategoryResourceAssociationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCostCategoryResourceAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListCostCategoryResourceAssociationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCustomLineItemVersions(request?: Operations.ListCustomLineItemVersionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListCustomLineItemVersionsOutput, Operations.ListCustomLineItemVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A paginated call to get a list of all custom line item versions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCustomLineItemVersions();
  // TODO: Handle 'response' of type ListCustomLineItemVersionsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCustomLineItemVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listCustomLineItemVersions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCustomLineItemVersionsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListCustomLineItemVersionsRequest](src/models/list-custom-line-item-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCustomLineItemVersions(request)`

- **OnSuccess**: <code>[ListCustomLineItemVersionsOutput](src/models/list-custom-line-item-versions-output.ts)</code>
- **OnError**: throws <code>[Operations.ListCustomLineItemVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCustomLineItemVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCustomLineItemVersionsOutput, Operations.ListCustomLineItemVersionsError&gt;</code>, with `result.value` of type <code>[ListCustomLineItemVersionsOutput](src/models/list-custom-line-item-versions-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCustomLineItems(request?: Operations.ListCustomLineItemsRequestParams, options?: RequestOptions): ApiPromise&lt;ListCustomLineItemsOutput, Operations.ListCustomLineItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A paginated call to get a list of all custom line items (FFLIs) for the given billing period. If you don't provide a billing period, the current billing period is used.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCustomLineItems();
  // TODO: Handle 'response' of type ListCustomLineItemsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCustomLineItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listCustomLineItems().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCustomLineItemsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListCustomLineItemsRequest](src/models/list-custom-line-items-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCustomLineItems(request)`

- **OnSuccess**: <code>[ListCustomLineItemsOutput](src/models/list-custom-line-items-output.ts)</code>
- **OnError**: throws <code>[Operations.ListCustomLineItemsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCustomLineItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCustomLineItemsOutput, Operations.ListCustomLineItemsError&gt;</code>, with `result.value` of type <code>[ListCustomLineItemsOutput](src/models/list-custom-line-items-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEfficiencyMetrics(request: Operations.ListEfficiencyMetricsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListEfficiencyMetricsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns cost efficiency metrics aggregated over time and optionally grouped by a specified dimension. The metrics provide insights into your cost optimization progress by tracking estimated savings, spending, and measures how effectively you're optimizing your Cloud resources. The operation supports both daily and monthly time granularities and allows grouping results by account ID, Amazon Web Services Region. Results are returned as time-series data, enabling you to analyze trends in your cost optimization performance over the specified time period.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listEfficiencyMetrics({
    xAmzTarget: XAmzTargetListEfficiencyMetrics.CostOptimizationHubServiceListEfficiencyMetrics,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEfficiencyMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEfficiencyMetrics({
    xAmzTarget: XAmzTargetListEfficiencyMetrics.CostOptimizationHubServiceListEfficiencyMetrics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEfficiencyMetrics](src/models/xamz-target-list-efficiency-metrics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEfficiencyMetrics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListEfficiencyMetricsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEfficiencyMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListEfficiencyMetricsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnrollmentStatuses(request: Operations.ListEnrollmentStatusesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListEnrollmentStatusesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the enrollment status for an account. It can also return the list of accounts that are enrolled under the organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listEnrollmentStatuses({
    xAmzTarget: XAmzTargetListEnrollmentStatuses.CostOptimizationHubServiceListEnrollmentStatuses,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEnrollmentStatusesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEnrollmentStatuses({
    xAmzTarget: XAmzTargetListEnrollmentStatuses.CostOptimizationHubServiceListEnrollmentStatuses,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEnrollmentStatuses](src/models/xamz-target-list-enrollment-statuses.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEnrollmentStatuses(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListEnrollmentStatusesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEnrollmentStatuses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListEnrollmentStatusesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnterpriseSupportLinkedAccountCharges(request: Operations.ListEnterpriseSupportLinkedAccountChargesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListEnterpriseSupportLinkedAccountChargesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Support-eligible spend broken down at linked account level.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listEnterpriseSupportLinkedAccountCharges({
    xAmzTarget:
      XAmzTargetListEnterpriseSupportLinkedAccountCharges.AwsBillingListEnterpriseSupportLinkedAccountCharges,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEnterpriseSupportLinkedAccountChargesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEnterpriseSupportLinkedAccountCharges({
    xAmzTarget:
      XAmzTargetListEnterpriseSupportLinkedAccountCharges.AwsBillingListEnterpriseSupportLinkedAccountCharges,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEnterpriseSupportLinkedAccountCharges](src/models/xamz-target-list-enterprise-support-linked-account-charges.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEnterpriseSupportLinkedAccountCharges(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListEnterpriseSupportLinkedAccountChargesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEnterpriseSupportLinkedAccountCharges(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListEnterpriseSupportLinkedAccountChargesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExecutions(request: Operations.ListExecutionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the historical executions for the export.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listExecutions({
    xAmzTarget: XAmzTargetListExecutions.AwsBillingAndCostManagementDataExportsListExecutions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listExecutions({
    xAmzTarget: XAmzTargetListExecutions.AwsBillingAndCostManagementDataExportsListExecutions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListExecutions](src/models/xamz-target-list-executions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listExecutions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListExecutionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListExecutionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInvoiceSummaries(request: Operations.ListInvoiceSummariesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListInvoiceSummariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves your invoice details programmatically, without line item details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listInvoiceSummaries({
    xAmzTarget: XAmzTargetListInvoiceSummaries.InvoicingListInvoiceSummaries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListInvoiceSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listInvoiceSummaries({ xAmzTarget: XAmzTargetListInvoiceSummaries.InvoicingListInvoiceSummaries })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListInvoiceSummaries](src/models/xamz-target-list-invoice-summaries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listInvoiceSummaries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListInvoiceSummariesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listInvoiceSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListInvoiceSummariesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPriceLists(request: Operations.ListPriceListsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListPriceListsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature is in preview release and is subject to change. Your use of Amazon Web Services Price List API is subject to the Beta Service Participation terms of the Amazon Web Services Service Terms (Section 1.10). This returns a list of Price List references that the requester if authorized to view, given a ServiceCode, CurrencyCode, and an EffectiveDate. Use without a RegionCode filter to list Price List references from all available Amazon Web Services Regions. Use with a RegionCode filter to get the Price List reference that's specific to a specific Amazon Web Services Region. You can use the PriceListArn from the response to get your preferred Price List files through the GetPriceListFileUrl API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listPriceLists({
    xAmzTarget: XAmzTargetListPriceLists.AwsPriceListServiceListPriceLists,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPriceListsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPriceLists({ xAmzTarget: XAmzTargetListPriceLists.AwsPriceListServiceListPriceLists })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPriceLists](src/models/xamz-target-list-price-lists.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPriceLists(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListPriceListsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPriceLists(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListPriceListsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPricingPlans(request?: Operations.ListPricingPlansRequestParams, options?: RequestOptions): ApiPromise&lt;ListPricingPlansOutput, Operations.ListPricingPlansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A paginated call to get pricing plans for the given billing period. If you don't provide a billing period, the current billing period is used.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPricingPlans();
  // TODO: Handle 'response' of type ListPricingPlansOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPricingPlansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listPricingPlans().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPricingPlansOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListPricingPlansRequest](src/models/list-pricing-plans-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPricingPlans(request)`

- **OnSuccess**: <code>[ListPricingPlansOutput](src/models/list-pricing-plans-output.ts)</code>
- **OnError**: throws <code>[Operations.ListPricingPlansError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPricingPlans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPricingPlansOutput, Operations.ListPricingPlansError&gt;</code>, with `result.value` of type <code>[ListPricingPlansOutput](src/models/list-pricing-plans-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPricingPlansAssociatedWithPricingRule(request?: Operations.ListPricingPlansAssociatedWithPricingRuleRequestParams, options?: RequestOptions): ApiPromise&lt;ListPricingPlansAssociatedWithPricingRuleOutput, Operations.ListPricingPlansAssociatedWithPricingRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list of the pricing plans that are associated with a pricing rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPricingPlansAssociatedWithPricingRule();
  // TODO: Handle 'response' of type ListPricingPlansAssociatedWithPricingRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPricingPlansAssociatedWithPricingRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listPricingPlansAssociatedWithPricingRule().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPricingPlansAssociatedWithPricingRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListPricingPlansAssociatedWithPricingRuleRequest](src/models/list-pricing-plans-associated-with-pricing-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPricingPlansAssociatedWithPricingRule(request)`

- **OnSuccess**: <code>[ListPricingPlansAssociatedWithPricingRuleOutput](src/models/list-pricing-plans-associated-with-pricing-rule-output.ts)</code>
- **OnError**: throws <code>[Operations.ListPricingPlansAssociatedWithPricingRuleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPricingPlansAssociatedWithPricingRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPricingPlansAssociatedWithPricingRuleOutput, Operations.ListPricingPlansAssociatedWithPricingRuleError&gt;</code>, with `result.value` of type <code>[ListPricingPlansAssociatedWithPricingRuleOutput](src/models/list-pricing-plans-associated-with-pricing-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPricingRules(request?: Operations.ListPricingRulesRequestParams, options?: RequestOptions): ApiPromise&lt;ListPricingRulesOutput, Operations.ListPricingRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a pricing rule that can be associated to a pricing plan, or set of pricing plans.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPricingRules();
  // TODO: Handle 'response' of type ListPricingRulesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPricingRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listPricingRules().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPricingRulesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListPricingRulesRequest](src/models/list-pricing-rules-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPricingRules(request)`

- **OnSuccess**: <code>[ListPricingRulesOutput](src/models/list-pricing-rules-output.ts)</code>
- **OnError**: throws <code>[Operations.ListPricingRulesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPricingRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPricingRulesOutput, Operations.ListPricingRulesError&gt;</code>, with `result.value` of type <code>[ListPricingRulesOutput](src/models/list-pricing-rules-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPricingRulesAssociatedToPricingPlan(request?: Operations.ListPricingRulesAssociatedToPricingPlanRequestParams, options?: RequestOptions): ApiPromise&lt;ListPricingRulesAssociatedToPricingPlanOutput, Operations.ListPricingRulesAssociatedToPricingPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the pricing rules that are associated with a pricing plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listPricingRulesAssociatedToPricingPlan();
  // TODO: Handle 'response' of type ListPricingRulesAssociatedToPricingPlanOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPricingRulesAssociatedToPricingPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listPricingRulesAssociatedToPricingPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPricingRulesAssociatedToPricingPlanOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListPricingRulesAssociatedToPricingPlanRequest](src/models/list-pricing-rules-associated-to-pricing-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPricingRulesAssociatedToPricingPlan(request)`

- **OnSuccess**: <code>[ListPricingRulesAssociatedToPricingPlanOutput](src/models/list-pricing-rules-associated-to-pricing-plan-output.ts)</code>
- **OnError**: throws <code>[Operations.ListPricingRulesAssociatedToPricingPlanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPricingRulesAssociatedToPricingPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPricingRulesAssociatedToPricingPlanOutput, Operations.ListPricingRulesAssociatedToPricingPlanError&gt;</code>, with `result.value` of type <code>[ListPricingRulesAssociatedToPricingPlanOutput](src/models/list-pricing-rules-associated-to-pricing-plan-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProcurementPortalSuppliers(request: Operations.ListProcurementPortalSuppliersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListProcurementPortalSuppliersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the suppliers configured for a specified procurement portal, including supplier identifiers and associated metadata. For faster, more reliable responses, use pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listProcurementPortalSuppliers({
    xAmzTarget: XAmzTargetListProcurementPortalSuppliers.InvoicingListProcurementPortalSuppliers,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListProcurementPortalSuppliersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listProcurementPortalSuppliers({
    xAmzTarget: XAmzTargetListProcurementPortalSuppliers.InvoicingListProcurementPortalSuppliers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListProcurementPortalSuppliers](src/models/xamz-target-list-procurement-portal-suppliers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listProcurementPortalSuppliers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListProcurementPortalSuppliersError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listProcurementPortalSuppliers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListProcurementPortalSuppliersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProcurementPortals(request: Operations.ListProcurementPortalsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListProcurementPortalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the Amazon Web Services-supported procurement portals for e-invoice delivery and purchase order retrieval. Each entry includes the portal identifier, name, and default feature configurations, which define the supported document and attachment types. For faster, more reliable responses, use pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listProcurementPortals({
    xAmzTarget: XAmzTargetListProcurementPortals.InvoicingListProcurementPortals,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListProcurementPortalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listProcurementPortals({ xAmzTarget: XAmzTargetListProcurementPortals.InvoicingListProcurementPortals })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListProcurementPortals](src/models/xamz-target-list-procurement-portals.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listProcurementPortals(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListProcurementPortalsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listProcurementPortals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListProcurementPortalsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRecommendationSummaries(request: Operations.ListRecommendationSummariesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRecommendationSummariesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a concise representation of savings estimates for resources. Also returns de-duped savings across different types of recommendations. The following filters are not supported for this API: recommendationIds, resourceArns, and resourceIds.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRecommendationSummaries({
    xAmzTarget: XAmzTargetListRecommendationSummaries.CostOptimizationHubServiceListRecommendationSummaries,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRecommendationSummariesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRecommendationSummaries({
    xAmzTarget: XAmzTargetListRecommendationSummaries.CostOptimizationHubServiceListRecommendationSummaries,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRecommendationSummaries](src/models/xamz-target-list-recommendation-summaries.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRecommendationSummaries(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRecommendationSummariesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRecommendationSummaries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRecommendationSummariesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRecommendedActions(request: Operations.ListRecommendedActionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRecommendedActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of recommended actions that match the filter criteria.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRecommendedActions({
    xAmzTarget:
      XAmzTargetListRecommendedActions.AwsBillingAndCostManagementRecommendedActionsListRecommendedActions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRecommendedActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRecommendedActions({
    xAmzTarget:
      XAmzTargetListRecommendedActions.AwsBillingAndCostManagementRecommendedActionsListRecommendedActions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRecommendedActions](src/models/xamz-target-list-recommended-actions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRecommendedActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRecommendedActionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRecommendedActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRecommendedActionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourcesAssociatedToCustomLineItem(request?: Operations.ListResourcesAssociatedToCustomLineItemRequestParams, options?: RequestOptions): ApiPromise&lt;ListResourcesAssociatedToCustomLineItemOutput, Operations.ListResourcesAssociatedToCustomLineItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the resources that are associated to a custom line item.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listResourcesAssociatedToCustomLineItem();
  // TODO: Handle 'response' of type ListResourcesAssociatedToCustomLineItemOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListResourcesAssociatedToCustomLineItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listResourcesAssociatedToCustomLineItem().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListResourcesAssociatedToCustomLineItemOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListResourcesAssociatedToCustomLineItemRequest](src/models/list-resources-associated-to-custom-line-item-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listResourcesAssociatedToCustomLineItem(request)`

- **OnSuccess**: <code>[ListResourcesAssociatedToCustomLineItemOutput](src/models/list-resources-associated-to-custom-line-item-output.ts)</code>
- **OnError**: throws <code>[Operations.ListResourcesAssociatedToCustomLineItemError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listResourcesAssociatedToCustomLineItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListResourcesAssociatedToCustomLineItemOutput, Operations.ListResourcesAssociatedToCustomLineItemError&gt;</code>, with `result.value` of type <code>[ListResourcesAssociatedToCustomLineItemOutput](src/models/list-resources-associated-to-custom-line-item-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSavingsPlansPurchaseRecommendationGeneration(request: Operations.ListSavingsPlansPurchaseRecommendationGenerationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListSavingsPlansPurchaseRecommendationGenerationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of your historical recommendation generations within the past 30 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listSavingsPlansPurchaseRecommendationGeneration({
    xAmzTarget:
      XAmzTargetListSavingsPlansPurchaseRecommendationGeneration.AwsInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSavingsPlansPurchaseRecommendationGenerationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listSavingsPlansPurchaseRecommendationGeneration({
    xAmzTarget:
      XAmzTargetListSavingsPlansPurchaseRecommendationGeneration.AwsInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSavingsPlansPurchaseRecommendationGeneration](src/models/xamz-target-list-savings-plans-purchase-recommendation-generation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSavingsPlansPurchaseRecommendationGeneration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListSavingsPlansPurchaseRecommendationGenerationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSavingsPlansPurchaseRecommendationGeneration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListSavingsPlansPurchaseRecommendationGenerationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSupplementalTaxRegistrations(request?: Operations.ListSupplementalTaxRegistrationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListSupplementalTaxRegistrationsResponse, Operations.ListSupplementalTaxRegistrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves supplemental tax registrations for a single account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listSupplementalTaxRegistrations();
  // TODO: Handle 'response' of type ListSupplementalTaxRegistrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListSupplementalTaxRegistrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listSupplementalTaxRegistrations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSupplementalTaxRegistrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListSupplementalTaxRegistrationsRequest](src/models/list-supplemental-tax-registrations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listSupplementalTaxRegistrations(request)`

- **OnSuccess**: <code>[ListSupplementalTaxRegistrationsResponse](src/models/list-supplemental-tax-registrations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListSupplementalTaxRegistrationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listSupplementalTaxRegistrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSupplementalTaxRegistrationsResponse, Operations.ListSupplementalTaxRegistrationsError&gt;</code>, with `result.value` of type <code>[ListSupplementalTaxRegistrationsResponse](src/models/list-supplemental-tax-registrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTables(request: Operations.ListTablesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all available tables in data exports.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTables({
    xAmzTarget: XAmzTargetListTables.AwsBillingAndCostManagementDataExportsListTables,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTables({ xAmzTarget: XAmzTargetListTables.AwsBillingAndCostManagementDataExportsListTables })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTables](src/models/xamz-target-list-tables.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTables(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTablesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTablesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTaxExemptions(request?: Operations.ListTaxExemptionsRequestParams, options?: RequestOptions): ApiPromise&lt;ListTaxExemptionsResponse, Operations.ListTaxExemptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the tax exemption of accounts listed in a consolidated billing family. The IAM action is tax:GetExemptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listTaxExemptions();
  // TODO: Handle 'response' of type ListTaxExemptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTaxExemptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listTaxExemptions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTaxExemptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListTaxExemptionsRequest](src/models/list-tax-exemptions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTaxExemptions(request)`

- **OnSuccess**: <code>[ListTaxExemptionsResponse](src/models/list-tax-exemptions-response.ts)</code>
- **OnError**: throws <code>[Operations.ListTaxExemptionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTaxExemptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTaxExemptionsResponse, Operations.ListTaxExemptionsError&gt;</code>, with `result.value` of type <code>[ListTaxExemptionsResponse](src/models/list-tax-exemptions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTaxRegistrations(request?: Operations.ListTaxRegistrationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListTaxRegistrationsResponse, Operations.ListTaxRegistrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the tax registration of accounts listed in a consolidated billing family. This can be used to retrieve up to 100 accounts' tax registrations in one call (default 50).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listTaxRegistrations();
  // TODO: Handle 'response' of type ListTaxRegistrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTaxRegistrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listTaxRegistrations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTaxRegistrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListTaxRegistrationsRequest](src/models/list-tax-registrations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTaxRegistrations(request)`

- **OnSuccess**: <code>[ListTaxRegistrationsResponse](src/models/list-tax-registrations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListTaxRegistrationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTaxRegistrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTaxRegistrationsResponse, Operations.ListTaxRegistrationsError&gt;</code>, with `result.value` of type <code>[ListTaxRegistrationsResponse](src/models/list-tax-registrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>provideAnomalyFeedback(request: Operations.ProvideAnomalyFeedbackRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ProvideAnomalyFeedbackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the feedback property of a given cost anomaly.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.provideAnomalyFeedback({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceOperationsApi.AwsInsightsIndexServiceProvideAnomalyFeedback,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ProvideAnomalyFeedbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .provideAnomalyFeedback({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceOperationsApi.AwsInsightsIndexServiceProvideAnomalyFeedback,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceOperationsApi](src/models/xamz-target-aws-cost-explorer-service-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.provideAnomalyFeedback(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ProvideAnomalyFeedbackError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.provideAnomalyFeedback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ProvideAnomalyFeedbackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putSupplementalTaxRegistration(request?: Operations.PutSupplementalTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;PutSupplementalTaxRegistrationResponse, Operations.PutSupplementalTaxRegistrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stores supplemental tax registration for a single account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putSupplementalTaxRegistration();
  // TODO: Handle 'response' of type PutSupplementalTaxRegistrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutSupplementalTaxRegistrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putSupplementalTaxRegistration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutSupplementalTaxRegistrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutSupplementalTaxRegistrationRequest](src/models/put-supplemental-tax-registration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putSupplementalTaxRegistration(request)`

- **OnSuccess**: <code>[PutSupplementalTaxRegistrationResponse](src/models/put-supplemental-tax-registration-response.ts)</code>
- **OnError**: throws <code>[Operations.PutSupplementalTaxRegistrationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putSupplementalTaxRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutSupplementalTaxRegistrationResponse, Operations.PutSupplementalTaxRegistrationError&gt;</code>, with `result.value` of type <code>[PutSupplementalTaxRegistrationResponse](src/models/put-supplemental-tax-registration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putTaxExemption(request?: Operations.PutTaxExemptionRequestParams, options?: RequestOptions): ApiPromise&lt;PutTaxExemptionResponse, Operations.PutTaxExemptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the tax exemption for a single account or all accounts listed in a consolidated billing family. The IAM action is tax:UpdateExemptions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putTaxExemption();
  // TODO: Handle 'response' of type PutTaxExemptionResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutTaxExemptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putTaxExemption().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutTaxExemptionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutTaxExemptionRequest](src/models/put-tax-exemption-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putTaxExemption(request)`

- **OnSuccess**: <code>[PutTaxExemptionResponse](src/models/put-tax-exemption-response.ts)</code>
- **OnError**: throws <code>[Operations.PutTaxExemptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putTaxExemption(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutTaxExemptionResponse, Operations.PutTaxExemptionError&gt;</code>, with `result.value` of type <code>[PutTaxExemptionResponse](src/models/put-tax-exemption-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putTaxInheritance(request?: Operations.PutTaxInheritanceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.PutTaxInheritanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The updated tax inheritance status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putTaxInheritance();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutTaxInheritanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putTaxInheritance().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetTaxInheritanceResponse](src/models/get-tax-inheritance-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putTaxInheritance(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.PutTaxInheritanceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putTaxInheritance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.PutTaxInheritanceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putTaxRegistration(request?: Operations.PutTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise&lt;PutTaxRegistrationResponse, Operations.PutTaxRegistrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates tax registration for a single account. You can't set a TRN if there's a pending TRN. You'll need to delete the pending TRN first. To call this API operation for specific countries, see the following country-specific requirements. Argentina RegistrationType valid values are CUIT (Clave Única de Identificación Tributaria) and CDI (Clave de Identificación). Bangladesh You must specify the tax registration certificate document in the taxRegistrationDocuments field of the VerificationDetails object. Brazil You must complete the tax registration process in the Payment preferences page in the Billing and Cost Management console. After your TRN and billing address are verified, you can call this API operation. For Amazon Web Services accounts created through Organizations, you can call this API operation when you don't have a billing address. Colombia You can provide a Registro Único Tributario (RUT) document in the verificationDetails field. If you provide the RUT document, you do not need to provide address and legal name. These will be populated based on your document. Georgia The valid personType values are Physical Person and Business. Indonesia PutTaxRegistration: The

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putTaxRegistration();
  // TODO: Handle 'response' of type PutTaxRegistrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutTaxRegistrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putTaxRegistration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutTaxRegistrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutTaxRegistrationRequest](src/models/put-tax-registration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putTaxRegistration(request)`

- **OnSuccess**: <code>[PutTaxRegistrationResponse](src/models/put-tax-registration-response.ts)</code>
- **OnError**: throws <code>[Operations.PutTaxRegistrationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putTaxRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutTaxRegistrationResponse, Operations.PutTaxRegistrationError&gt;</code>, with `result.value` of type <code>[PutTaxRegistrationResponse](src/models/put-tax-registration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>redeemCredits(request: Operations.RedeemCreditsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RedeemCreditsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Redeems an Amazon Web Services promotional credit code on behalf of the calling account. On success, a new credit is added to the account's credit ledger with the amount, validity period, and applicable products defined by the promotion. The credit is then automatically applied to subsequent bills according to the standard credit application order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.redeemCredits({ xAmzTarget: XAmzTargetRedeemCredits.AwsBillingRedeemCredits });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RedeemCreditsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .redeemCredits({ xAmzTarget: XAmzTargetRedeemCredits.AwsBillingRedeemCredits })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRedeemCredits](src/models/xamz-target-redeem-credits.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.redeemCredits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RedeemCreditsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.redeemCredits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RedeemCreditsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>returnSavingsPlan(request?: Operations.ReturnSavingsPlanRequestParams, options?: RequestOptions): ApiPromise&lt;ReturnSavingsPlanResponse, Operations.ReturnSavingsPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the specified Savings Plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.returnSavingsPlan();
  // TODO: Handle 'response' of type ReturnSavingsPlanResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ReturnSavingsPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.returnSavingsPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReturnSavingsPlanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ReturnSavingsPlanRequest](src/models/return-savings-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.returnSavingsPlan(request)`

- **OnSuccess**: <code>[ReturnSavingsPlanResponse](src/models/return-savings-plan-response.ts)</code>
- **OnError**: throws <code>[Operations.ReturnSavingsPlanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.returnSavingsPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReturnSavingsPlanResponse, Operations.ReturnSavingsPlanError&gt;</code>, with `result.value` of type <code>[ReturnSavingsPlanResponse](src/models/return-savings-plan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendProcurementPortalValidation(request: Operations.SendProcurementPortalValidationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SendProcurementPortalValidationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). Sends a validation request for a procurement portal preference. This operation initiates the validation process by issuing a validation code that confirms ownership and connectivity of the configured procurement portal endpoint. Use VerifyProcurementPortalValidation to submit the received code and complete validation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.sendProcurementPortalValidation({
    xAmzTarget: XAmzTargetSendProcurementPortalValidation.InvoicingSendProcurementPortalValidation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SendProcurementPortalValidationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .sendProcurementPortalValidation({
    xAmzTarget: XAmzTargetSendProcurementPortalValidation.InvoicingSendProcurementPortalValidation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSendProcurementPortalValidation](src/models/xamz-target-send-procurement-portal-validation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.sendProcurementPortalValidation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SendProcurementPortalValidationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.sendProcurementPortalValidation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SendProcurementPortalValidationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCommitmentPurchaseAnalysis(request: Operations.StartCommitmentPurchaseAnalysisRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartCommitmentPurchaseAnalysisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specifies the parameters of a planned commitment purchase and starts the generation of the analysis. This enables you to estimate the cost, coverage, and utilization impact of your planned commitment purchases.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startCommitmentPurchaseAnalysis({
    xAmzTarget:
      XAmzTargetStartCommitmentPurchaseAnalysis.AwsInsightsIndexServiceStartCommitmentPurchaseAnalysis,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartCommitmentPurchaseAnalysisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startCommitmentPurchaseAnalysis({
    xAmzTarget:
      XAmzTargetStartCommitmentPurchaseAnalysis.AwsInsightsIndexServiceStartCommitmentPurchaseAnalysis,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartCommitmentPurchaseAnalysis](src/models/xamz-target-start-commitment-purchase-analysis.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startCommitmentPurchaseAnalysis(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartCommitmentPurchaseAnalysisError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startCommitmentPurchaseAnalysis(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartCommitmentPurchaseAnalysisError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCostAllocationTagBackfill(request: Operations.StartCostAllocationTagBackfillRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartCostAllocationTagBackfillError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Request a cost allocation tag backfill. This will backfill the activation status (either active or inactive) for all tag keys from para:BackfillFrom up to the time this request is made. You can request a backfill once every 24 hours.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startCostAllocationTagBackfill({
    xAmzTarget:
      XAmzTargetStartCostAllocationTagBackfill.AwsInsightsIndexServiceStartCostAllocationTagBackfill,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartCostAllocationTagBackfillError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startCostAllocationTagBackfill({
    xAmzTarget:
      XAmzTargetStartCostAllocationTagBackfill.AwsInsightsIndexServiceStartCostAllocationTagBackfill,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartCostAllocationTagBackfill](src/models/xamz-target-start-cost-allocation-tag-backfill.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startCostAllocationTagBackfill(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartCostAllocationTagBackfillError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startCostAllocationTagBackfill(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartCostAllocationTagBackfillError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startSavingsPlansPurchaseRecommendationGeneration(request: Operations.StartSavingsPlansPurchaseRecommendationGenerationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartSavingsPlansPurchaseRecommendationGenerationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Requests a Savings Plans recommendation generation. This enables you to calculate a fresh set of Savings Plans recommendations that takes your latest usage data and current Savings Plans inventory into account. You can refresh Savings Plans recommendations up to three times daily for a consolidated billing family. StartSavingsPlansPurchaseRecommendationGeneration has no request syntax because no input parameters are needed to support this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startSavingsPlansPurchaseRecommendationGeneration({
    xAmzTarget:
      XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration.AwsInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartSavingsPlansPurchaseRecommendationGenerationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startSavingsPlansPurchaseRecommendationGeneration({
    xAmzTarget:
      XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration.AwsInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration](src/models/xamz-target-start-savings-plans-purchase-recommendation-generation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startSavingsPlansPurchaseRecommendationGeneration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartSavingsPlansPurchaseRecommendationGenerationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startSavingsPlansPurchaseRecommendationGeneration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartSavingsPlansPurchaseRecommendationGenerationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource to which to add tags. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.TagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResourceAwsCostExplorerServiceOperationsApi(request: Operations.TagResourceAwsCostExplorerServiceOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.TagResourceAwsCostExplorerServiceOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

An API operation for adding one or more tags (key-value pairs) to a resource. You can use the TagResource operation with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value you specify replaces the previous value for that tag. Although the maximum number of array members is 200, user-tag maximum is 50. The remaining are reserved for Amazon Web Services use.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.tagResourceAwsCostExplorerServiceOperationsApi({
    xAmzTarget: XAmzTargetTagResource.AwsInsightsIndexServiceTagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceAwsCostExplorerServiceOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResourceAwsCostExplorerServiceOperationsApi({
    xAmzTarget: XAmzTargetTagResource.AwsInsightsIndexServiceTagResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagResource](src/models/xamz-target-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResourceAwsCostExplorerServiceOperationsApi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.TagResourceAwsCostExplorerServiceOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResourceAwsCostExplorerServiceOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.TagResourceAwsCostExplorerServiceOperationsApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfu(request?: Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds the specified tags to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.tagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfu();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .tagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfu()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[TagResourceRequestTagResource](src/models/tag-resource-request-tag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.tagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfu(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.tagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfu(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specified tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource to which to delete tags. |
| <code>tagKeys</code> | <code>string[]</code> | The tags to delete from the resource as a list of key-value pairs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UntagResourceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResourceAwsCostExplorerServiceOperationsApi(request: Operations.UntagResourceAwsCostExplorerServiceOperationsApiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UntagResourceAwsCostExplorerServiceOperationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.untagResourceAwsCostExplorerServiceOperationsApi({
    xAmzTarget: XAmzTargetUntagResource.AwsInsightsIndexServiceUntagResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceAwsCostExplorerServiceOperationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResourceAwsCostExplorerServiceOperationsApi({
    xAmzTarget: XAmzTargetUntagResource.AwsInsightsIndexServiceUntagResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagResource](src/models/xamz-target-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResourceAwsCostExplorerServiceOperationsApi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UntagResourceAwsCostExplorerServiceOperationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResourceAwsCostExplorerServiceOperationsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UntagResourceAwsCostExplorerServiceOperationsApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResourceAwsCostExplorerServiceOperationsApiVariantEinmkl(request?: Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.untagResourceAwsCostExplorerServiceOperationsApiVariantEinmkl();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .untagResourceAwsCostExplorerServiceOperationsApiVariantEinmkl()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UntagResourceRequestUntagResource](src/models/untag-resource-request-untag-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.untagResourceAwsCostExplorerServiceOperationsApiVariantEinmkl(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.untagResourceAwsCostExplorerServiceOperationsApiVariantEinmkl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBillingGroup(request?: Operations.UpdateBillingGroupRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateBillingGroupOutput, Operations.UpdateBillingGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This updates an existing billing group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateBillingGroup();
  // TODO: Handle 'response' of type UpdateBillingGroupOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateBillingGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateBillingGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBillingGroupOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateBillingGroupRequest](src/models/update-billing-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateBillingGroup(request)`

- **OnSuccess**: <code>[UpdateBillingGroupOutput](src/models/update-billing-group-output.ts)</code>
- **OnError**: throws <code>[Operations.UpdateBillingGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateBillingGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBillingGroupOutput, Operations.UpdateBillingGroupError&gt;</code>, with `result.value` of type <code>[UpdateBillingGroupOutput](src/models/update-billing-group-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBillingPreferences(request: Operations.UpdateBillingPreferencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateBillingPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates billing preferences for the specified feature. Each feature targets a distinct billing capability and has its own set of supported keys. The action sets the value for each provided key; keys not present in the request are unchanged. Sharing keys (RI_SHARING, CREDIT_SHARING, CREDIT_LEVEL_SHARING, and sharing keys under CREDIT_PREFERENCE_OPTIONS) may only be set by the management account of a consolidated billing family. The credit/{creditId}/status key may be set by member accounts for credits they own, or by the management account for any credit in the family.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateBillingPreferences({
    xAmzTarget: XAmzTargetUpdateBillingPreferences.AwsBillingUpdateBillingPreferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateBillingPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateBillingPreferences({
    xAmzTarget: XAmzTargetUpdateBillingPreferences.AwsBillingUpdateBillingPreferences,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateBillingPreferences](src/models/xamz-target-update-billing-preferences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateBillingPreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateBillingPreferencesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateBillingPreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateBillingPreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBillingTransferPreference(request?: Operations.UpdateBillingTransferPreferenceRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateBillingTransferPreferenceOutput, Operations.UpdateBillingTransferPreferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the auto billing group creation preference for a billing transfer. When the preference is enabled, Billing Conductor automatically creates an indirect billing transfer billing group in your account, with the pricing plan that you specify, for each account that transfers its bill to the bill source account of this billing transfer. The preference applies only to billing groups that are created after you enable it. Enabling the preference requires the iam:CreateServiceLinkedRole permission. While a pricing plan is specified in an enabled preference, you can't delete that pricing plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateBillingTransferPreference();
  // TODO: Handle 'response' of type UpdateBillingTransferPreferenceOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateBillingTransferPreferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateBillingTransferPreference().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBillingTransferPreferenceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmznClientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that you specify to ensure idempotency of the request. Idempotency ensures that an API request completes no more than one time. With an idempotent request, if the original request completes successfully, any subsequent retries complete successfully without performing any further actions. |
| <code>body?</code> | <code>[UpdateBillingTransferPreferenceRequest](src/models/update-billing-transfer-preference-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateBillingTransferPreference(request)`

- **OnSuccess**: <code>[UpdateBillingTransferPreferenceOutput](src/models/update-billing-transfer-preference-output.ts)</code>
- **OnError**: throws <code>[Operations.UpdateBillingTransferPreferenceError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateBillingTransferPreference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBillingTransferPreferenceOutput, Operations.UpdateBillingTransferPreferenceError&gt;</code>, with `result.value` of type <code>[UpdateBillingTransferPreferenceOutput](src/models/update-billing-transfer-preference-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCostAllocationTagsStatus(request: Operations.UpdateCostAllocationTagsStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateCostAllocationTagsStatusApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates status for cost allocation tags in bulk, with maximum batch size of 20. If the tag status that's updated is the same as the existing tag status, the request doesn't fail. Instead, it doesn't have any effect on the tag status (for example, activating the active tag).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateCostAllocationTagsStatus({
    xAmzTarget:
      XAmzTargetUpdateCostAllocationTagsStatus.AwsInsightsIndexServiceUpdateCostAllocationTagsStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateCostAllocationTagsStatusApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateCostAllocationTagsStatus({
    xAmzTarget:
      XAmzTargetUpdateCostAllocationTagsStatus.AwsInsightsIndexServiceUpdateCostAllocationTagsStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateCostAllocationTagsStatus](src/models/xamz-target-update-cost-allocation-tags-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateCostAllocationTagsStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateCostAllocationTagsStatusApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateCostAllocationTagsStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateCostAllocationTagsStatusApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCustomLineItem(request?: Operations.UpdateCustomLineItemRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateCustomLineItemOutput, Operations.UpdateCustomLineItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing custom line item in the current or previous billing period.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateCustomLineItem();
  // TODO: Handle 'response' of type UpdateCustomLineItemOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateCustomLineItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updateCustomLineItem().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCustomLineItemOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateCustomLineItemRequest](src/models/update-custom-line-item-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateCustomLineItem(request)`

- **OnSuccess**: <code>[UpdateCustomLineItemOutput](src/models/update-custom-line-item-output.ts)</code>
- **OnError**: throws <code>[Operations.UpdateCustomLineItemError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateCustomLineItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCustomLineItemOutput, Operations.UpdateCustomLineItemError&gt;</code>, with `result.value` of type <code>[UpdateCustomLineItemOutput](src/models/update-custom-line-item-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnrollmentStatus(request: Operations.UpdateEnrollmentStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateEnrollmentStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the enrollment (opt in and opt out) status of an account to the Cost Optimization Hub service. If the account is a management account of an organization, this action can also be used to enroll member accounts of the organization. You must have the appropriate permissions to opt in to Cost Optimization Hub and to view its recommendations. When you opt in, Cost Optimization Hub automatically creates a service-linked role in your account to access its data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateEnrollmentStatus({
    xAmzTarget: XAmzTargetUpdateEnrollmentStatus.CostOptimizationHubServiceUpdateEnrollmentStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateEnrollmentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateEnrollmentStatus({
    xAmzTarget: XAmzTargetUpdateEnrollmentStatus.CostOptimizationHubServiceUpdateEnrollmentStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateEnrollmentStatus](src/models/xamz-target-update-enrollment-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateEnrollmentStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateEnrollmentStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateEnrollmentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateEnrollmentStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePreferences(request: Operations.UpdatePreferencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdatePreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a set of preferences for an account in order to add account-specific preferences into the service. These preferences impact how the savings associated with recommendations are presented.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updatePreferences({
    xAmzTarget: XAmzTargetUpdatePreferences.CostOptimizationHubServiceUpdatePreferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updatePreferences({ xAmzTarget: XAmzTargetUpdatePreferences.CostOptimizationHubServiceUpdatePreferences })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdatePreferences](src/models/xamz-target-update-preferences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdatePreferencesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdatePreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePricingPlan(request?: Operations.UpdatePricingPlanRequestParams, options?: RequestOptions): ApiPromise&lt;UpdatePricingPlanOutput, Operations.UpdatePricingPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This updates an existing pricing plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updatePricingPlan();
  // TODO: Handle 'response' of type UpdatePricingPlanOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePricingPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updatePricingPlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePricingPlanOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdatePricingPlanRequest](src/models/update-pricing-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePricingPlan(request)`

- **OnSuccess**: <code>[UpdatePricingPlanOutput](src/models/update-pricing-plan-output.ts)</code>
- **OnError**: throws <code>[Operations.UpdatePricingPlanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePricingPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePricingPlanOutput, Operations.UpdatePricingPlanError&gt;</code>, with `result.value` of type <code>[UpdatePricingPlanOutput](src/models/update-pricing-plan-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePricingRule(request?: Operations.UpdatePricingRuleRequestParams, options?: RequestOptions): ApiPromise&lt;UpdatePricingRuleOutput, Operations.UpdatePricingRuleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing pricing rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updatePricingRule();
  // TODO: Handle 'response' of type UpdatePricingRuleOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdatePricingRuleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.updatePricingRule().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePricingRuleOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdatePricingRuleRequest](src/models/update-pricing-rule-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updatePricingRule(request)`

- **OnSuccess**: <code>[UpdatePricingRuleOutput](src/models/update-pricing-rule-output.ts)</code>
- **OnError**: throws <code>[Operations.UpdatePricingRuleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updatePricingRule(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePricingRuleOutput, Operations.UpdatePricingRuleError&gt;</code>, with `result.value` of type <code>[UpdatePricingRuleOutput](src/models/update-pricing-rule-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProcurementPortalPreferenceStatus(request: Operations.UpdateProcurementPortalPreferenceStatusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateProcurementPortalPreferenceStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). Updates the status of a procurement portal preference, including the activation state of e-invoice delivery and purchase order retrieval features.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateProcurementPortalPreferenceStatus({
    xAmzTarget:
      XAmzTargetUpdateProcurementPortalPreferenceStatus.InvoicingUpdateProcurementPortalPreferenceStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateProcurementPortalPreferenceStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateProcurementPortalPreferenceStatus({
    xAmzTarget:
      XAmzTargetUpdateProcurementPortalPreferenceStatus.InvoicingUpdateProcurementPortalPreferenceStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateProcurementPortalPreferenceStatus](src/models/xamz-target-update-procurement-portal-preference-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateProcurementPortalPreferenceStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateProcurementPortalPreferenceStatusError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateProcurementPortalPreferenceStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateProcurementPortalPreferenceStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>upgradeAccountPlan(request: Operations.UpgradeAccountPlanRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpgradeAccountPlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The account plan type for the Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.upgradeAccountPlan({
    xAmzTarget: XAmzTargetUpgradeAccountPlan.AwsFreeTierServiceUpgradeAccountPlan,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpgradeAccountPlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .upgradeAccountPlan({ xAmzTarget: XAmzTargetUpgradeAccountPlan.AwsFreeTierServiceUpgradeAccountPlan })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpgradeAccountPlan](src/models/xamz-target-upgrade-account-plan.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.upgradeAccountPlan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpgradeAccountPlanError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.upgradeAccountPlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpgradeAccountPlanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyProcurementPortalValidation(request: Operations.VerifyProcurementPortalValidationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.VerifyProcurementPortalValidationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). Submits a validation code to complete the validation of a procurement portal preference. Use this operation after calling SendProcurementPortalValidation to confirm ownership and connectivity of the configured procurement portal endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.verifyProcurementPortalValidation({
    xAmzTarget: XAmzTargetVerifyProcurementPortalValidation.InvoicingVerifyProcurementPortalValidation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.VerifyProcurementPortalValidationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .verifyProcurementPortalValidation({
    xAmzTarget: XAmzTargetVerifyProcurementPortalValidation.InvoicingVerifyProcurementPortalValidation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerifyProcurementPortalValidation](src/models/xamz-target-verify-procurement-portal-validation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.verifyProcurementPortalValidation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.VerifyProcurementPortalValidationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.verifyProcurementPortalValidation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.VerifyProcurementPortalValidationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ProcurementPortalPreferenceApi

> Source: [ProcurementPortalPreferenceApi](src/resources/procurement-portal-preference-api.ts)

<details>
<summary><code>createProcurementPortalPreference(request: ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). Creates a procurement portal preference configuration for e-invoice delivery and purchase order retrieval. This preference defines how invoices are delivered to a procurement portal and how purchase orders are retrieved.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.procurementPortalPreferenceApi.createProcurementPortalPreference({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi.InvoicingCreateProcurementPortalPreference,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.procurementPortalPreferenceApi
  .createProcurementPortalPreference({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi.InvoicingCreateProcurementPortalPreference,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceProcurementPortalPreferenceApi](src/models/xamz-target-aws-cost-explorer-service-procurement-portal-preference-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.procurementPortalPreferenceApi.createProcurementPortalPreference(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceError](src/resources/procurement-portal-preference-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.procurementPortalPreferenceApi.createProcurementPortalPreference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProcurementPortalPreferenceApi.CreateProcurementPortalPreferenceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProcurementPortalPreference(request: ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). Deletes an existing procurement portal preference. This action cannot be undone. Active e-invoice delivery and PO retrieval configurations will be terminated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.procurementPortalPreferenceApi.deleteProcurementPortalPreference({
    xAmzTarget: XAmzTargetDeleteProcurementPortalPreference.InvoicingDeleteProcurementPortalPreference,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.procurementPortalPreferenceApi
  .deleteProcurementPortalPreference({
    xAmzTarget: XAmzTargetDeleteProcurementPortalPreference.InvoicingDeleteProcurementPortalPreference,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteProcurementPortalPreference](src/models/xamz-target-delete-procurement-portal-preference.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.procurementPortalPreferenceApi.deleteProcurementPortalPreference(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceError](src/resources/procurement-portal-preference-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.procurementPortalPreferenceApi.deleteProcurementPortalPreference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProcurementPortalPreferenceApi.DeleteProcurementPortalPreferenceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getProcurementPortalPreference(request: ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). Retrieves the details of a specific procurement portal preference configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.procurementPortalPreferenceApi.getProcurementPortalPreference({
    xAmzTarget: XAmzTargetGetProcurementPortalPreference.InvoicingGetProcurementPortalPreference,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.procurementPortalPreferenceApi
  .getProcurementPortalPreference({
    xAmzTarget: XAmzTargetGetProcurementPortalPreference.InvoicingGetProcurementPortalPreference,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetProcurementPortalPreference](src/models/xamz-target-get-procurement-portal-preference.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.procurementPortalPreferenceApi.getProcurementPortalPreference(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceError](src/resources/procurement-portal-preference-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.procurementPortalPreferenceApi.getProcurementPortalPreference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProcurementPortalPreferenceApi.GetProcurementPortalPreferenceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProcurementPortalPreferences(request: ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). Retrieves a list of procurement portal preferences associated with the Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.procurementPortalPreferenceApi.listProcurementPortalPreferences({
    xAmzTarget: XAmzTargetListProcurementPortalPreferences.InvoicingListProcurementPortalPreferences,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.procurementPortalPreferenceApi
  .listProcurementPortalPreferences({
    xAmzTarget: XAmzTargetListProcurementPortalPreferences.InvoicingListProcurementPortalPreferences,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListProcurementPortalPreferences](src/models/xamz-target-list-procurement-portal-preferences.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.procurementPortalPreferenceApi.listProcurementPortalPreferences(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesError](src/resources/procurement-portal-preference-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.procurementPortalPreferenceApi.listProcurementPortalPreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProcurementPortalPreferenceApi.ListProcurementPortalPreferencesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putProcurementPortalPreference(request: ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This feature API is subject to changing at any time. For more information, see the Amazon Web Services Service Terms (Betas and Previews). Updates an existing procurement portal preference configuration. This operation can modify settings for e-invoice delivery and purchase order retrieval.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.procurementPortalPreferenceApi.putProcurementPortalPreference({
    xAmzTarget: XAmzTargetPutProcurementPortalPreference.InvoicingPutProcurementPortalPreference,
  });
} catch (err) {
  // TODO: Handle 'err' of type ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.procurementPortalPreferenceApi
  .putProcurementPortalPreference({
    xAmzTarget: XAmzTargetPutProcurementPortalPreference.InvoicingPutProcurementPortalPreference,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutProcurementPortalPreference](src/models/xamz-target-put-procurement-portal-preference.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.procurementPortalPreferenceApi.putProcurementPortalPreference(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceError](src/resources/procurement-portal-preference-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.procurementPortalPreferenceApi.putProcurementPortalPreference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ProcurementPortalPreferenceApi.PutProcurementPortalPreferenceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Recommendations

> Source: [Recommendations](src/resources/recommendations.ts)

<details>
<summary><code>getRecommendation(request: Recommendations.GetRecommendationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Recommendations.GetRecommendationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns both the current and recommended resource configuration and the estimated cost impact for a recommendation. The recommendationId is only valid for up to a maximum of 24 hours as recommendations are refreshed daily. To retrieve the recommendationId, use the ListRecommendations API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.recommendations.getRecommendation({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceRecommendationsApi.CostOptimizationHubServiceGetRecommendation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Recommendations.GetRecommendationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recommendations
  .getRecommendation({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceRecommendationsApi.CostOptimizationHubServiceGetRecommendation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceRecommendationsApi](src/models/xamz-target-aws-cost-explorer-service-recommendations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recommendations.getRecommendation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Recommendations.GetRecommendationError](src/resources/recommendations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recommendations.getRecommendation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Recommendations.GetRecommendationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReservationPurchaseRecommendation(request: Recommendations.GetReservationPurchaseRecommendationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Recommendations.GetReservationPurchaseRecommendationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets recommendations for reservation purchases. These recommendations might help you to reduce your costs. Reservations provide a discounted hourly rate (up to 75%) compared to On-Demand pricing. Amazon Web Services generates your recommendations by identifying your On-Demand usage during a specific time period and collecting your usage into categories that are eligible for a reservation. After Amazon Web Services has these categories, it simulates every combination of reservations in each category of usage to identify the best number of each type of Reserved Instance (RI) to purchase to maximize your estimated savings. For example, Amazon Web Services automatically aggregates your Amazon EC2 Linux, shared tenancy, and c4 family usage in the US West (Oregon) Region and recommends that you buy size-flexible regional reservations to apply to the c4 family usage. Amazon Web Services recommends the smallest size instance in an instance family. This makes it easier to purchase a size-flexible Reserved Instance (RI). Amazon Web Services also shows the equal number of normalized units. This way, you can purchase any instance size that you want. For this example, your RI recommendation is 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.recommendations.getReservationPurchaseRecommendation({
    xAmzTarget:
      XAmzTargetGetReservationPurchaseRecommendation.AwsInsightsIndexServiceGetReservationPurchaseRecommendation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Recommendations.GetReservationPurchaseRecommendationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recommendations
  .getReservationPurchaseRecommendation({
    xAmzTarget:
      XAmzTargetGetReservationPurchaseRecommendation.AwsInsightsIndexServiceGetReservationPurchaseRecommendation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetReservationPurchaseRecommendation](src/models/xamz-target-get-reservation-purchase-recommendation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recommendations.getReservationPurchaseRecommendation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Recommendations.GetReservationPurchaseRecommendationError](src/resources/recommendations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recommendations.getReservationPurchaseRecommendation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Recommendations.GetReservationPurchaseRecommendationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRightsizingRecommendation(request: Recommendations.GetRightsizingRecommendationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Recommendations.GetRightsizingRecommendationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates recommendations that help you save cost by identifying idle and underutilized Amazon EC2 instances. Recommendations are generated to either downsize or terminate instances, along with providing savings detail and metrics. For more information about calculation and function, see Optimizing Your Cost with Rightsizing Recommendations in the Billing and Cost Management User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.recommendations.getRightsizingRecommendation({
    xAmzTarget: XAmzTargetGetRightsizingRecommendation.AwsInsightsIndexServiceGetRightsizingRecommendation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Recommendations.GetRightsizingRecommendationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recommendations
  .getRightsizingRecommendation({
    xAmzTarget: XAmzTargetGetRightsizingRecommendation.AwsInsightsIndexServiceGetRightsizingRecommendation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRightsizingRecommendation](src/models/xamz-target-get-rightsizing-recommendation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recommendations.getRightsizingRecommendation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Recommendations.GetRightsizingRecommendationError](src/resources/recommendations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recommendations.getRightsizingRecommendation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Recommendations.GetRightsizingRecommendationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSavingsPlansPurchaseRecommendation(request: Recommendations.GetSavingsPlansPurchaseRecommendationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Recommendations.GetSavingsPlansPurchaseRecommendationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the Savings Plans recommendations for your account. First use StartSavingsPlansPurchaseRecommendationGeneration to generate a new set of recommendations, and then use GetSavingsPlansPurchaseRecommendation to retrieve them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.recommendations.getSavingsPlansPurchaseRecommendation({
    xAmzTarget:
      XAmzTargetGetSavingsPlansPurchaseRecommendation.AwsInsightsIndexServiceGetSavingsPlansPurchaseRecommendation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Recommendations.GetSavingsPlansPurchaseRecommendationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recommendations
  .getSavingsPlansPurchaseRecommendation({
    xAmzTarget:
      XAmzTargetGetSavingsPlansPurchaseRecommendation.AwsInsightsIndexServiceGetSavingsPlansPurchaseRecommendation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSavingsPlansPurchaseRecommendation](src/models/xamz-target-get-savings-plans-purchase-recommendation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recommendations.getSavingsPlansPurchaseRecommendation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Recommendations.GetSavingsPlansPurchaseRecommendationError](src/resources/recommendations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recommendations.getSavingsPlansPurchaseRecommendation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Recommendations.GetSavingsPlansPurchaseRecommendationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRecommendations(request: Recommendations.ListRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Recommendations.ListRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of recommendations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.recommendations.listRecommendations({
    xAmzTarget: XAmzTargetListRecommendations.CostOptimizationHubServiceListRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type Recommendations.ListRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.recommendations
  .listRecommendations({
    xAmzTarget: XAmzTargetListRecommendations.CostOptimizationHubServiceListRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRecommendations](src/models/xamz-target-list-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.recommendations.listRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Recommendations.ListRecommendationsError](src/resources/recommendations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.recommendations.listRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Recommendations.ListRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ReportDefinitionApi

> Source: [ReportDefinitionApi](src/resources/report-definition-api.ts)

<details>
<summary><code>deleteReportDefinition(request: ReportDefinitionApi.DeleteReportDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReportDefinitionApi.DeleteReportDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified report. Any tags associated with the report are also deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.reportDefinitionApi.deleteReportDefinition({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceReportDefinitionApi.AwsOrigamiServiceGatewayServiceDeleteReportDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReportDefinitionApi.DeleteReportDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reportDefinitionApi
  .deleteReportDefinition({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceReportDefinitionApi.AwsOrigamiServiceGatewayServiceDeleteReportDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceReportDefinitionApi](src/models/xamz-target-aws-cost-explorer-service-report-definition-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reportDefinitionApi.deleteReportDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReportDefinitionApi.DeleteReportDefinitionError](src/resources/report-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reportDefinitionApi.deleteReportDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReportDefinitionApi.DeleteReportDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReportDefinitions(request: ReportDefinitionApi.DescribeReportDefinitionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReportDefinitionApi.DescribeReportDefinitionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Amazon Web Services Cost and Usage Report available to this account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.reportDefinitionApi.describeReportDefinitions({
    xAmzTarget: XAmzTargetDescribeReportDefinitions.AwsOrigamiServiceGatewayServiceDescribeReportDefinitions,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReportDefinitionApi.DescribeReportDefinitionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reportDefinitionApi
  .describeReportDefinitions({
    xAmzTarget: XAmzTargetDescribeReportDefinitions.AwsOrigamiServiceGatewayServiceDescribeReportDefinitions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReportDefinitions](src/models/xamz-target-describe-report-definitions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reportDefinitionApi.describeReportDefinitions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReportDefinitionApi.DescribeReportDefinitionsError](src/resources/report-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reportDefinitionApi.describeReportDefinitions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReportDefinitionApi.DescribeReportDefinitionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyReportDefinition(request: ReportDefinitionApi.ModifyReportDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReportDefinitionApi.ModifyReportDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Allows you to programmatically update your report preferences.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.reportDefinitionApi.modifyReportDefinition({
    xAmzTarget: XAmzTargetModifyReportDefinition.AwsOrigamiServiceGatewayServiceModifyReportDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReportDefinitionApi.ModifyReportDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reportDefinitionApi
  .modifyReportDefinition({
    xAmzTarget: XAmzTargetModifyReportDefinition.AwsOrigamiServiceGatewayServiceModifyReportDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyReportDefinition](src/models/xamz-target-modify-report-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reportDefinitionApi.modifyReportDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReportDefinitionApi.ModifyReportDefinitionError](src/resources/report-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reportDefinitionApi.modifyReportDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReportDefinitionApi.ModifyReportDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putReportDefinition(request: ReportDefinitionApi.PutReportDefinitionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ReportDefinitionApi.PutReportDefinitionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new report using the description that you provide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.reportDefinitionApi.putReportDefinition({
    xAmzTarget: XAmzTargetPutReportDefinition.AwsOrigamiServiceGatewayServicePutReportDefinition,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReportDefinitionApi.PutReportDefinitionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reportDefinitionApi
  .putReportDefinition({
    xAmzTarget: XAmzTargetPutReportDefinition.AwsOrigamiServiceGatewayServicePutReportDefinition,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutReportDefinition](src/models/xamz-target-put-report-definition.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reportDefinitionApi.putReportDefinition(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReportDefinitionApi.PutReportDefinitionError](src/resources/report-definition-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reportDefinitionApi.putReportDefinition(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReportDefinitionApi.PutReportDefinitionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ScheduledReportApi

> Source: [ScheduledReportApi](src/resources/scheduled-report-api.ts)

<details>
<summary><code>createScheduledReport(request: ScheduledReportApi.CreateScheduledReportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledReportApi.CreateScheduledReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new scheduled report for a dashboard. A scheduled report automatically generates and delivers dashboard snapshots on a recurring schedule. Reports are delivered within 15 minutes of the scheduled delivery time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledReportApi.createScheduledReport({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceScheduledReportApi.AwsbcmDashboardsServiceCreateScheduledReport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledReportApi.CreateScheduledReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledReportApi
  .createScheduledReport({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceScheduledReportApi.AwsbcmDashboardsServiceCreateScheduledReport,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceScheduledReportApi](src/models/xamz-target-aws-cost-explorer-service-scheduled-report-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledReportApi.createScheduledReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledReportApi.CreateScheduledReportError](src/resources/scheduled-report-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledReportApi.createScheduledReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledReportApi.CreateScheduledReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteScheduledReport(request: ScheduledReportApi.DeleteScheduledReportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledReportApi.DeleteScheduledReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified scheduled report. This is an irreversible operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledReportApi.deleteScheduledReport({
    xAmzTarget: XAmzTargetDeleteScheduledReport.AwsbcmDashboardsServiceDeleteScheduledReport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledReportApi.DeleteScheduledReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledReportApi
  .deleteScheduledReport({
    xAmzTarget: XAmzTargetDeleteScheduledReport.AwsbcmDashboardsServiceDeleteScheduledReport,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteScheduledReport](src/models/xamz-target-delete-scheduled-report.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledReportApi.deleteScheduledReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledReportApi.DeleteScheduledReportError](src/resources/scheduled-report-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledReportApi.deleteScheduledReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledReportApi.DeleteScheduledReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeScheduledReport(request: ScheduledReportApi.ExecuteScheduledReportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledReportApi.ExecuteScheduledReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Triggers an immediate execution of a scheduled report, outside of its regular schedule. The scheduled report must be in ENABLED state. Calling this operation on a DISABLED scheduled report returns a ValidationException. If a clientToken is provided, the service uses it for idempotency. Requests with the same client token will not trigger a new execution within the same minute.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledReportApi.executeScheduledReport({
    xAmzTarget: XAmzTargetExecuteScheduledReport.AwsbcmDashboardsServiceExecuteScheduledReport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledReportApi.ExecuteScheduledReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledReportApi
  .executeScheduledReport({
    xAmzTarget: XAmzTargetExecuteScheduledReport.AwsbcmDashboardsServiceExecuteScheduledReport,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExecuteScheduledReport](src/models/xamz-target-execute-scheduled-report.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledReportApi.executeScheduledReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledReportApi.ExecuteScheduledReportError](src/resources/scheduled-report-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledReportApi.executeScheduledReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledReportApi.ExecuteScheduledReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getScheduledReport(request: ScheduledReportApi.GetScheduledReportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledReportApi.GetScheduledReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the configuration and metadata of a specified scheduled report.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledReportApi.getScheduledReport({
    xAmzTarget: XAmzTargetGetScheduledReport.AwsbcmDashboardsServiceGetScheduledReport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledReportApi.GetScheduledReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledReportApi
  .getScheduledReport({ xAmzTarget: XAmzTargetGetScheduledReport.AwsbcmDashboardsServiceGetScheduledReport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetScheduledReport](src/models/xamz-target-get-scheduled-report.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledReportApi.getScheduledReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledReportApi.GetScheduledReportError](src/resources/scheduled-report-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledReportApi.getScheduledReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledReportApi.GetScheduledReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listScheduledReports(request: ScheduledReportApi.ListScheduledReportsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledReportApi.ListScheduledReportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of scheduled reports in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledReportApi.listScheduledReports({
    xAmzTarget: XAmzTargetListScheduledReports.AwsbcmDashboardsServiceListScheduledReports,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledReportApi.ListScheduledReportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledReportApi
  .listScheduledReports({
    xAmzTarget: XAmzTargetListScheduledReports.AwsbcmDashboardsServiceListScheduledReports,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListScheduledReports](src/models/xamz-target-list-scheduled-reports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledReportApi.listScheduledReports(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledReportApi.ListScheduledReportsError](src/resources/scheduled-report-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledReportApi.listScheduledReports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledReportApi.ListScheduledReportsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateScheduledReport(request: ScheduledReportApi.UpdateScheduledReportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ScheduledReportApi.UpdateScheduledReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing scheduled report's properties, including its name, description, schedule configuration, and widget settings. Only the parameters included in the request are updated; all other properties remain unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.scheduledReportApi.updateScheduledReport({
    xAmzTarget: XAmzTargetUpdateScheduledReport.AwsbcmDashboardsServiceUpdateScheduledReport,
  });
} catch (err) {
  // TODO: Handle 'err' of type ScheduledReportApi.UpdateScheduledReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scheduledReportApi
  .updateScheduledReport({
    xAmzTarget: XAmzTargetUpdateScheduledReport.AwsbcmDashboardsServiceUpdateScheduledReport,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateScheduledReport](src/models/xamz-target-update-scheduled-report.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scheduledReportApi.updateScheduledReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ScheduledReportApi.UpdateScheduledReportError](src/resources/scheduled-report-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scheduledReportApi.updateScheduledReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ScheduledReportApi.UpdateScheduledReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SourceView

> Source: [SourceView](src/resources/source-view.ts)

<details>
<summary><code>associateSourceViews(request: SourceView.AssociateSourceViewsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SourceView.AssociateSourceViewsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates one or more source billing views with an existing billing view. This allows creating aggregate billing views that combine data from multiple sources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sourceView.associateSourceViews({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceSourceViewApi.AwsBillingAssociateSourceViews,
  });
} catch (err) {
  // TODO: Handle 'err' of type SourceView.AssociateSourceViewsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceView
  .associateSourceViews({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceSourceViewApi.AwsBillingAssociateSourceViews,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceSourceViewApi](src/models/xamz-target-aws-cost-explorer-service-source-view-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceView.associateSourceViews(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SourceView.AssociateSourceViewsError](src/resources/source-view.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceView.associateSourceViews(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SourceView.AssociateSourceViewsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateSourceViews(request: SourceView.DisassociateSourceViewsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SourceView.DisassociateSourceViewsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the association between one or more source billing views and an existing billing view. This allows modifying the composition of aggregate billing views.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sourceView.disassociateSourceViews({
    xAmzTarget: XAmzTargetDisassociateSourceViews.AwsBillingDisassociateSourceViews,
  });
} catch (err) {
  // TODO: Handle 'err' of type SourceView.DisassociateSourceViewsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceView
  .disassociateSourceViews({
    xAmzTarget: XAmzTargetDisassociateSourceViews.AwsBillingDisassociateSourceViews,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisassociateSourceViews](src/models/xamz-target-disassociate-source-views.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceView.disassociateSourceViews(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SourceView.DisassociateSourceViewsError](src/resources/source-view.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceView.disassociateSourceViews(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SourceView.DisassociateSourceViewsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSourceViewsForBillingView(request: SourceView.ListSourceViewsForBillingViewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SourceView.ListSourceViewsForBillingViewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the source views (managed Amazon Web Services billing views) associated with the billing view.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.sourceView.listSourceViewsForBillingView({
    xAmzTarget: XAmzTargetListSourceViewsForBillingView.AwsBillingListSourceViewsForBillingView,
  });
} catch (err) {
  // TODO: Handle 'err' of type SourceView.ListSourceViewsForBillingViewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sourceView
  .listSourceViewsForBillingView({
    xAmzTarget: XAmzTargetListSourceViewsForBillingView.AwsBillingListSourceViewsForBillingView,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSourceViewsForBillingView](src/models/xamz-target-list-source-views-for-billing-view.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sourceView.listSourceViewsForBillingView(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SourceView.ListSourceViewsForBillingViewError](src/resources/source-view.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sourceView.listSourceViewsForBillingView(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SourceView.ListSourceViewsForBillingViewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## SubscriberApi

> Source: [SubscriberApi](src/resources/subscriber-api.ts)

<details>
<summary><code>createSubscriber(request: SubscriberApi.CreateSubscriberRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubscriberApi.CreateSubscriberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a subscriber. You must create the associated budget and notification before you create the subscriber.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscriberApi.createSubscriber({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceSubscriberApi.AwsBudgetServiceGatewayCreateSubscriber,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubscriberApi.CreateSubscriberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriberApi
  .createSubscriber({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceSubscriberApi.AwsBudgetServiceGatewayCreateSubscriber,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceSubscriberApi](src/models/xamz-target-aws-cost-explorer-service-subscriber-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriberApi.createSubscriber(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubscriberApi.CreateSubscriberError](src/resources/subscriber-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriberApi.createSubscriber(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubscriberApi.CreateSubscriberError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSubscriber(request: SubscriberApi.DeleteSubscriberRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubscriberApi.DeleteSubscriberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a subscriber. Deleting the last subscriber to a notification also deletes the notification.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscriberApi.deleteSubscriber({
    xAmzTarget: XAmzTargetDeleteSubscriber.AwsBudgetServiceGatewayDeleteSubscriber,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubscriberApi.DeleteSubscriberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriberApi
  .deleteSubscriber({ xAmzTarget: XAmzTargetDeleteSubscriber.AwsBudgetServiceGatewayDeleteSubscriber })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteSubscriber](src/models/xamz-target-delete-subscriber.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriberApi.deleteSubscriber(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubscriberApi.DeleteSubscriberError](src/resources/subscriber-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriberApi.deleteSubscriber(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubscriberApi.DeleteSubscriberError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSubscribersForNotification(request: SubscriberApi.DescribeSubscribersForNotificationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubscriberApi.DescribeSubscribersForNotificationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the subscribers that are associated with a notification.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscriberApi.describeSubscribersForNotification({
    xAmzTarget:
      XAmzTargetDescribeSubscribersForNotification.AwsBudgetServiceGatewayDescribeSubscribersForNotification,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubscriberApi.DescribeSubscribersForNotificationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriberApi
  .describeSubscribersForNotification({
    xAmzTarget:
      XAmzTargetDescribeSubscribersForNotification.AwsBudgetServiceGatewayDescribeSubscribersForNotification,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeSubscribersForNotification](src/models/xamz-target-describe-subscribers-for-notification.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriberApi.describeSubscribersForNotification(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubscriberApi.DescribeSubscribersForNotificationError](src/resources/subscriber-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriberApi.describeSubscribersForNotification(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubscriberApi.DescribeSubscribersForNotificationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubscriber(request: SubscriberApi.UpdateSubscriberRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, SubscriberApi.UpdateSubscriberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a subscriber.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.subscriberApi.updateSubscriber({
    xAmzTarget: XAmzTargetUpdateSubscriber.AwsBudgetServiceGatewayUpdateSubscriber,
  });
} catch (err) {
  // TODO: Handle 'err' of type SubscriberApi.UpdateSubscriberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.subscriberApi
  .updateSubscriber({ xAmzTarget: XAmzTargetUpdateSubscriber.AwsBudgetServiceGatewayUpdateSubscriber })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateSubscriber](src/models/xamz-target-update-subscriber.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.subscriberApi.updateSubscriber(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[SubscriberApi.UpdateSubscriberError](src/resources/subscriber-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.subscriberApi.updateSubscriber(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, SubscriberApi.UpdateSubscriberError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>getTags(request: Tags.GetTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.GetTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queries for available tag keys and tag values for a specified period. You can search the tag values for an arbitrary string.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.getTags({
    xAmzTarget: XAmzTargetAwsCostExplorerServiceTagsApi.AwsInsightsIndexServiceGetTags,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.GetTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .getTags({ xAmzTarget: XAmzTargetAwsCostExplorerServiceTagsApi.AwsInsightsIndexServiceGetTags })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceTagsApi](src/models/xamz-target-aws-cost-explorer-service-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.getTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.GetTagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.getTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.GetTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCostAllocationTags(request: Tags.ListCostAllocationTagsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListCostAllocationTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a list of cost allocation tags. All inputs in the API are optional and serve as filters. By default, all cost allocation tags are returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listCostAllocationTags({
    xAmzTarget: XAmzTargetListCostAllocationTags.AwsInsightsIndexServiceListCostAllocationTags,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListCostAllocationTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listCostAllocationTags({
    xAmzTarget: XAmzTargetListCostAllocationTags.AwsInsightsIndexServiceListCostAllocationTags,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCostAllocationTags](src/models/xamz-target-list-cost-allocation-tags.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listCostAllocationTags(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListCostAllocationTagsError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listCostAllocationTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListCostAllocationTagsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of resource tags associated with the resource specified by the Amazon Resource Name (ARN).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsInsightsIndexServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AwsInsightsIndexServiceListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResourceAwsCostExplorerServiceTagsApi(request: Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiRequest, options?: RequestOptions): ApiPromise&lt;BillingconductorListTagsForResourceResponse, Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list the tags for a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResourceAwsCostExplorerServiceTagsApi({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type BillingconductorListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsForResourceAwsCostExplorerServiceTagsApi({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BillingconductorListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) that identifies the resource to list the tags. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResourceAwsCostExplorerServiceTagsApi(request)`

- **OnSuccess**: <code>[BillingconductorListTagsForResourceResponse](src/models/billingconductor-list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResourceAwsCostExplorerServiceTagsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BillingconductorListTagsForResourceResponse, Tags.ListTagsForResourceAwsCostExplorerServiceTagsApiError&gt;</code>, with `result.value` of type <code>[BillingconductorListTagsForResourceResponse](src/models/billingconductor-list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource2(request: Tags.TagResource2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource2({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource2({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource to which to add tags. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResource2Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResource2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource2(request: Tags.UntagResource2Request, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResource2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes specified tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource2({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResource2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource2({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource to which to delete tags. |
| <code>tagKeys</code> | <code>string[]</code> | The tags to delete from the resource as a list of key-value pairs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource2(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResource2Error](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResource2Error&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WorkloadEstimate

> Source: [WorkloadEstimate](src/resources/workload-estimate.ts)

<details>
<summary><code>createWorkloadEstimate(request: WorkloadEstimate.CreateWorkloadEstimateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadEstimate.CreateWorkloadEstimateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new workload estimate to model costs for a specific workload.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadEstimate.createWorkloadEstimate({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi.AwsbcmPricingCalculatorCreateWorkloadEstimate,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEstimate.CreateWorkloadEstimateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEstimate
  .createWorkloadEstimate({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi.AwsbcmPricingCalculatorCreateWorkloadEstimate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceWorkloadEstimateApi](src/models/xamz-target-aws-cost-explorer-service-workload-estimate-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEstimate.createWorkloadEstimate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadEstimate.CreateWorkloadEstimateError](src/resources/workload-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEstimate.createWorkloadEstimate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadEstimate.CreateWorkloadEstimateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkloadEstimate(request: WorkloadEstimate.DeleteWorkloadEstimateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadEstimate.DeleteWorkloadEstimateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing workload estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadEstimate.deleteWorkloadEstimate({
    xAmzTarget: XAmzTargetDeleteWorkloadEstimate.AwsbcmPricingCalculatorDeleteWorkloadEstimate,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEstimate.DeleteWorkloadEstimateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEstimate
  .deleteWorkloadEstimate({
    xAmzTarget: XAmzTargetDeleteWorkloadEstimate.AwsbcmPricingCalculatorDeleteWorkloadEstimate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteWorkloadEstimate](src/models/xamz-target-delete-workload-estimate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEstimate.deleteWorkloadEstimate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadEstimate.DeleteWorkloadEstimateError](src/resources/workload-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEstimate.deleteWorkloadEstimate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadEstimate.DeleteWorkloadEstimateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getWorkloadEstimate(request: WorkloadEstimate.GetWorkloadEstimateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadEstimate.GetWorkloadEstimateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details of a specific workload estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadEstimate.getWorkloadEstimate({
    xAmzTarget: XAmzTargetGetWorkloadEstimate.AwsbcmPricingCalculatorGetWorkloadEstimate,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEstimate.GetWorkloadEstimateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEstimate
  .getWorkloadEstimate({
    xAmzTarget: XAmzTargetGetWorkloadEstimate.AwsbcmPricingCalculatorGetWorkloadEstimate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetWorkloadEstimate](src/models/xamz-target-get-workload-estimate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEstimate.getWorkloadEstimate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadEstimate.GetWorkloadEstimateError](src/resources/workload-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEstimate.getWorkloadEstimate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadEstimate.GetWorkloadEstimateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkloadEstimates(request: WorkloadEstimate.ListWorkloadEstimatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadEstimate.ListWorkloadEstimatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all workload estimates for the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadEstimate.listWorkloadEstimates({
    xAmzTarget: XAmzTargetListWorkloadEstimates.AwsbcmPricingCalculatorListWorkloadEstimates,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEstimate.ListWorkloadEstimatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEstimate
  .listWorkloadEstimates({
    xAmzTarget: XAmzTargetListWorkloadEstimates.AwsbcmPricingCalculatorListWorkloadEstimates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListWorkloadEstimates](src/models/xamz-target-list-workload-estimates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEstimate.listWorkloadEstimates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadEstimate.ListWorkloadEstimatesError](src/resources/workload-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEstimate.listWorkloadEstimates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadEstimate.ListWorkloadEstimatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkloadEstimate(request: WorkloadEstimate.UpdateWorkloadEstimateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadEstimate.UpdateWorkloadEstimateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing workload estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadEstimate.updateWorkloadEstimate({
    xAmzTarget: XAmzTargetUpdateWorkloadEstimate.AwsbcmPricingCalculatorUpdateWorkloadEstimate,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEstimate.UpdateWorkloadEstimateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEstimate
  .updateWorkloadEstimate({
    xAmzTarget: XAmzTargetUpdateWorkloadEstimate.AwsbcmPricingCalculatorUpdateWorkloadEstimate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateWorkloadEstimate](src/models/xamz-target-update-workload-estimate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEstimate.updateWorkloadEstimate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadEstimate.UpdateWorkloadEstimateError](src/resources/workload-estimate.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEstimate.updateWorkloadEstimate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadEstimate.UpdateWorkloadEstimateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WorkloadEstimateUsage

> Source: [WorkloadEstimateUsage](src/resources/workload-estimate-usage.ts)

<details>
<summary><code>batchCreateWorkloadEstimateUsage(request: WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create Amazon Web Services service usage that you want to model in a Workload Estimate. The BatchCreateWorkloadEstimateUsage operation doesn't have its own IAM permission. To authorize this operation for Amazon Web Services principals, include the permission bcm-pricing-calculator:CreateWorkloadEstimateUsage in your policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadEstimateUsage.batchCreateWorkloadEstimateUsage({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi.AwsbcmPricingCalculatorBatchCreateWorkloadEstimateUsage,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEstimateUsage
  .batchCreateWorkloadEstimateUsage({
    xAmzTarget:
      XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi.AwsbcmPricingCalculatorBatchCreateWorkloadEstimateUsage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsCostExplorerServiceWorkloadEstimateUsageApi](src/models/xamz-target-aws-cost-explorer-service-workload-estimate-usage-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEstimateUsage.batchCreateWorkloadEstimateUsage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageApiError](src/resources/workload-estimate-usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEstimateUsage.batchCreateWorkloadEstimateUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadEstimateUsage.BatchCreateWorkloadEstimateUsageApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteWorkloadEstimateUsage(request: WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete usage that you have created in a Workload estimate. You can only delete usage that you had added and cannot model deletion (or removal) of a existing usage. If you want model removal of an existing usage, see BatchUpdateWorkloadEstimateUsage. The BatchDeleteWorkloadEstimateUsage operation doesn't have its own IAM permission. To authorize this operation for Amazon Web Services principals, include the permission bcm-pricing-calculator:DeleteWorkloadEstimateUsage in your policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadEstimateUsage.batchDeleteWorkloadEstimateUsage({
    xAmzTarget:
      XAmzTargetBatchDeleteWorkloadEstimateUsage.AwsbcmPricingCalculatorBatchDeleteWorkloadEstimateUsage,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEstimateUsage
  .batchDeleteWorkloadEstimateUsage({
    xAmzTarget:
      XAmzTargetBatchDeleteWorkloadEstimateUsage.AwsbcmPricingCalculatorBatchDeleteWorkloadEstimateUsage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchDeleteWorkloadEstimateUsage](src/models/xamz-target-batch-delete-workload-estimate-usage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEstimateUsage.batchDeleteWorkloadEstimateUsage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageApiError](src/resources/workload-estimate-usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEstimateUsage.batchDeleteWorkloadEstimateUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadEstimateUsage.BatchDeleteWorkloadEstimateUsageApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchUpdateWorkloadEstimateUsage(request: WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a newly added or existing usage lines. You can update the usage amounts and usage group based on a usage ID and a Workload estimate ID. The BatchUpdateWorkloadEstimateUsage operation doesn't have its own IAM permission. To authorize this operation for Amazon Web Services principals, include the permission bcm-pricing-calculator:UpdateWorkloadEstimateUsage in your policies.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadEstimateUsage.batchUpdateWorkloadEstimateUsage({
    xAmzTarget:
      XAmzTargetBatchUpdateWorkloadEstimateUsage.AwsbcmPricingCalculatorBatchUpdateWorkloadEstimateUsage,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEstimateUsage
  .batchUpdateWorkloadEstimateUsage({
    xAmzTarget:
      XAmzTargetBatchUpdateWorkloadEstimateUsage.AwsbcmPricingCalculatorBatchUpdateWorkloadEstimateUsage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchUpdateWorkloadEstimateUsage](src/models/xamz-target-batch-update-workload-estimate-usage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEstimateUsage.batchUpdateWorkloadEstimateUsage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageApiError](src/resources/workload-estimate-usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEstimateUsage.batchUpdateWorkloadEstimateUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadEstimateUsage.BatchUpdateWorkloadEstimateUsageApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkloadEstimateUsage(request: WorkloadEstimateUsage.ListWorkloadEstimateUsageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, WorkloadEstimateUsage.ListWorkloadEstimateUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the usage associated with a workload estimate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.workloadEstimateUsage.listWorkloadEstimateUsage({
    xAmzTarget: XAmzTargetListWorkloadEstimateUsage.AwsbcmPricingCalculatorListWorkloadEstimateUsage,
  });
} catch (err) {
  // TODO: Handle 'err' of type WorkloadEstimateUsage.ListWorkloadEstimateUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workloadEstimateUsage
  .listWorkloadEstimateUsage({
    xAmzTarget: XAmzTargetListWorkloadEstimateUsage.AwsbcmPricingCalculatorListWorkloadEstimateUsage,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListWorkloadEstimateUsage](src/models/xamz-target-list-workload-estimate-usage.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workloadEstimateUsage.listWorkloadEstimateUsage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[WorkloadEstimateUsage.ListWorkloadEstimateUsageError](src/resources/workload-estimate-usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workloadEstimateUsage.listWorkloadEstimateUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, WorkloadEstimateUsage.ListWorkloadEstimateUsageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonBillingAndCostManagementError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

