<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 130 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-billing-and-cost-management`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAccounts

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateAccounts(request?: Operations.AssociateAccountsRequestParams, options?: RequestOptions): ApiPromise<AssociateAccountsOutput, Operations.AssociateAccountsError>`
- **Wire**: `POST /associate-accounts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateAccountsOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.AssociateAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociateAccountsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssociateAccountsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssociateAccountsRequest` | `associateAccountsRequestSchema` | `src/models/associate-accounts-request.ts` |
| `AssociateAccountsOutput` | `associateAccountsOutputSchema` | `src/models/associate-accounts-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### associatePricingRules

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associatePricingRules(request?: Operations.AssociatePricingRulesRequestParams, options?: RequestOptions): ApiPromise<AssociatePricingRulesOutput, Operations.AssociatePricingRulesError>`
- **Wire**: `PUT /associate-pricing-rules`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociatePricingRulesOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.AssociatePricingRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AssociatePricingRulesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AssociatePricingRulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssociatePricingRulesRequest` | `associatePricingRulesRequestSchema` | `src/models/associate-pricing-rules-request.ts` |
| `AssociatePricingRulesOutput` | `associatePricingRulesOutputSchema` | `src/models/associate-pricing-rules-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### batchAssociateResourcesToCustomLineItem

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchAssociateResourcesToCustomLineItem(request?: Operations.BatchAssociateResourcesToCustomLineItemRequestParams, options?: RequestOptions): ApiPromise<BatchAssociateResourcesToCustomLineItemOutput, Operations.BatchAssociateResourcesToCustomLineItemError>`
- **Wire**: `PUT /batch-associate-resources-to-custom-line-item`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchAssociateResourcesToCustomLineItemOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.BatchAssociateResourcesToCustomLineItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchAssociateResourcesToCustomLineItemRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchAssociateResourcesToCustomLineItemRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchAssociateResourcesToCustomLineItemRequest` | `batchAssociateResourcesToCustomLineItemRequestSchema` | `src/models/batch-associate-resources-to-custom-line-item-request.ts` |
| `BatchAssociateResourcesToCustomLineItemOutput` | `batchAssociateResourcesToCustomLineItemOutputSchema` | `src/models/batch-associate-resources-to-custom-line-item-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### batchDeleteTaxRegistration

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchDeleteTaxRegistration(request?: Operations.BatchDeleteTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise<BatchDeleteTaxRegistrationResponse, Operations.BatchDeleteTaxRegistrationApiError>`
- **Wire**: `POST /BatchDeleteTaxRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDeleteTaxRegistrationResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.BatchDeleteTaxRegistrationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxConflictException"` [409] `TaxConflictException` · `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchDeleteTaxRegistrationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchDeleteTaxRegistrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchDeleteTaxRegistrationRequest` | `batchDeleteTaxRegistrationRequestSchema` | `src/models/batch-delete-tax-registration-request.ts` |
| `BatchDeleteTaxRegistrationResponse` | `batchDeleteTaxRegistrationResponseSchema` | `src/models/batch-delete-tax-registration-response.ts` |
| `TaxConflictException` | `taxConflictExceptionSchema` | `src/models/tax-conflict-exception.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### batchDisassociateResourcesFromCustomLineItem

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchDisassociateResourcesFromCustomLineItem(request?: Operations.BatchDisassociateResourcesFromCustomLineItemRequestParams, options?: RequestOptions): ApiPromise<BatchDisassociateResourcesFromCustomLineItemOutput, Operations.BatchDisassociateResourcesFromCustomLineItemError>`
- **Wire**: `PUT /batch-disassociate-resources-from-custom-line-item`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDisassociateResourcesFromCustomLineItemOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.BatchDisassociateResourcesFromCustomLineItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchDisassociateResourcesFromCustomLineItemRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchDisassociateResourcesFromCustomLineItemRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchDisassociateResourcesFromCustomLineItemRequest` | `batchDisassociateResourcesFromCustomLineItemRequestSchema` | `src/models/batch-disassociate-resources-from-custom-line-item-request.ts` |
| `BatchDisassociateResourcesFromCustomLineItemOutput` | `batchDisassociateResourcesFromCustomLineItemOutputSchema` | `src/models/batch-disassociate-resources-from-custom-line-item-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### batchGetInvoiceProfile

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchGetInvoiceProfile(request: Operations.BatchGetInvoiceProfileRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.BatchGetInvoiceProfileError>`
- **Wire**: `POST /#BatchGetInvoiceProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.BatchGetInvoiceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetInvoiceProfileRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchGetInvoiceProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchGetInvoiceProfile` | `xAmzTargetBatchGetInvoiceProfileSchema` | `src/models/xamz-target-batch-get-invoice-profile.ts` |

### batchGetTaxExemptions

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchGetTaxExemptions(request?: Operations.BatchGetTaxExemptionsRequestParams, options?: RequestOptions): ApiPromise<BatchGetTaxExemptionsResponse, Operations.BatchGetTaxExemptionsError>`
- **Wire**: `POST /BatchGetTaxExemptions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetTaxExemptionsResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.BatchGetTaxExemptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetTaxExemptionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetTaxExemptionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetTaxExemptionsRequest` | `batchGetTaxExemptionsRequestSchema` | `src/models/batch-get-tax-exemptions-request.ts` |
| `BatchGetTaxExemptionsResponse` | `batchGetTaxExemptionsResponseSchema` | `src/models/batch-get-tax-exemptions-response.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### batchPutTaxRegistration

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchPutTaxRegistration(request?: Operations.BatchPutTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise<BatchPutTaxRegistrationResponse, Operations.BatchPutTaxRegistrationApiError>`
- **Wire**: `POST /BatchPutTaxRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchPutTaxRegistrationResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.BatchPutTaxRegistrationApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxConflictException"` [409] `TaxConflictException` · `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchPutTaxRegistrationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchPutTaxRegistrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchPutTaxRegistrationRequest` | `batchPutTaxRegistrationRequestSchema` | `src/models/batch-put-tax-registration-request.ts` |
| `BatchPutTaxRegistrationResponse` | `batchPutTaxRegistrationResponseSchema` | `src/models/batch-put-tax-registration-response.ts` |
| `TaxConflictException` | `taxConflictExceptionSchema` | `src/models/tax-conflict-exception.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### createBillingGroup

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createBillingGroup(request?: Operations.CreateBillingGroupRequestParams, options?: RequestOptions): ApiPromise<CreateBillingGroupOutput, Operations.CreateBillingGroupError>`
- **Wire**: `POST /create-billing-group`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBillingGroupOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.CreateBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateBillingGroupRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `CreateBillingGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateBillingGroupRequest` | `createBillingGroupRequestSchema` | `src/models/create-billing-group-request.ts` |
| `CreateBillingGroupOutput` | `createBillingGroupOutputSchema` | `src/models/create-billing-group-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### createCustomLineItem

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCustomLineItem(request?: Operations.CreateCustomLineItemRequestParams, options?: RequestOptions): ApiPromise<CreateCustomLineItemOutput, Operations.CreateCustomLineItemError>`
- **Wire**: `POST /create-custom-line-item`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCustomLineItemOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.CreateCustomLineItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateCustomLineItemRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `CreateCustomLineItemRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateCustomLineItemRequest` | `createCustomLineItemRequestSchema` | `src/models/create-custom-line-item-request.ts` |
| `CreateCustomLineItemOutput` | `createCustomLineItemOutputSchema` | `src/models/create-custom-line-item-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### createPricingPlan

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPricingPlan(request?: Operations.CreatePricingPlanRequestParams, options?: RequestOptions): ApiPromise<CreatePricingPlanOutput, Operations.CreatePricingPlanError>`
- **Wire**: `POST /create-pricing-plan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePricingPlanOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.CreatePricingPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePricingPlanRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `CreatePricingPlanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatePricingPlanRequest` | `createPricingPlanRequestSchema` | `src/models/create-pricing-plan-request.ts` |
| `CreatePricingPlanOutput` | `createPricingPlanOutputSchema` | `src/models/create-pricing-plan-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### createPricingRule

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createPricingRule(request?: Operations.CreatePricingRuleRequestParams, options?: RequestOptions): ApiPromise<CreatePricingRuleOutput, Operations.CreatePricingRuleError>`
- **Wire**: `POST /create-pricing-rule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePricingRuleOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.CreatePricingRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"serviceLimitExceededException"` [402] `ServiceLimitExceededException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePricingRuleRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `CreatePricingRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatePricingRuleRequest` | `createPricingRuleRequestSchema` | `src/models/create-pricing-rule-request.ts` |
| `CreatePricingRuleOutput` | `createPricingRuleOutputSchema` | `src/models/create-pricing-rule-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `ServiceLimitExceededException` | `serviceLimitExceededExceptionSchema` | `src/models/service-limit-exceeded-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### createSavingsPlan

- **Server**: `serverSavingsplansRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSavingsPlan(request?: Operations.CreateSavingsPlanRequestParams, options?: RequestOptions): ApiPromise<CreateSavingsPlanResponse, Operations.CreateSavingsPlanError>`
- **Wire**: `POST /CreateSavingsPlan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSavingsPlanResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.CreateSavingsPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"savingsplansResourceNotFoundException"` [404] `SavingsplansResourceNotFoundException` · `"savingsplansServiceQuotaExceededException"` [402] `SavingsplansServiceQuotaExceededException` · `"savingsplansValidationException"` [400] `SavingsplansValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateSavingsPlanRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateSavingsPlanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSavingsPlanRequest` | `createSavingsPlanRequestSchema` | `src/models/create-savings-plan-request.ts` |
| `CreateSavingsPlanResponse` | `createSavingsPlanResponseSchema` | `src/models/create-savings-plan-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `SavingsplansResourceNotFoundException` | `savingsplansResourceNotFoundExceptionSchema` | `src/models/savingsplans-resource-not-found-exception.ts` |
| `SavingsplansServiceQuotaExceededException` | `savingsplansServiceQuotaExceededExceptionSchema` | `src/models/savingsplans-service-quota-exceeded-exception.ts` |
| `SavingsplansValidationException` | `savingsplansValidationExceptionSchema` | `src/models/savingsplans-validation-exception.ts` |

### deleteBillingGroup

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteBillingGroup(request?: Operations.DeleteBillingGroupRequestParams, options?: RequestOptions): ApiPromise<DeleteBillingGroupOutput, Operations.DeleteBillingGroupError>`
- **Wire**: `POST /delete-billing-group`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteBillingGroupOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DeleteBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteBillingGroupRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteBillingGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteBillingGroupRequest` | `deleteBillingGroupRequestSchema` | `src/models/delete-billing-group-request.ts` |
| `DeleteBillingGroupOutput` | `deleteBillingGroupOutputSchema` | `src/models/delete-billing-group-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### deleteCustomLineItem

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCustomLineItem(request?: Operations.DeleteCustomLineItemRequestParams, options?: RequestOptions): ApiPromise<DeleteCustomLineItemOutput, Operations.DeleteCustomLineItemError>`
- **Wire**: `POST /delete-custom-line-item`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCustomLineItemOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DeleteCustomLineItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteCustomLineItemRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteCustomLineItemRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteCustomLineItemRequest` | `deleteCustomLineItemRequestSchema` | `src/models/delete-custom-line-item-request.ts` |
| `DeleteCustomLineItemOutput` | `deleteCustomLineItemOutputSchema` | `src/models/delete-custom-line-item-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### deletePricingPlan

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePricingPlan(request?: Operations.DeletePricingPlanRequestParams, options?: RequestOptions): ApiPromise<DeletePricingPlanOutput, Operations.DeletePricingPlanError>`
- **Wire**: `POST /delete-pricing-plan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePricingPlanOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DeletePricingPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeletePricingPlanRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeletePricingPlanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePricingPlanRequest` | `deletePricingPlanRequestSchema` | `src/models/delete-pricing-plan-request.ts` |
| `DeletePricingPlanOutput` | `deletePricingPlanOutputSchema` | `src/models/delete-pricing-plan-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### deletePricingRule

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deletePricingRule(request?: Operations.DeletePricingRuleRequestParams, options?: RequestOptions): ApiPromise<DeletePricingRuleOutput, Operations.DeletePricingRuleError>`
- **Wire**: `POST /delete-pricing-rule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeletePricingRuleOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DeletePricingRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeletePricingRuleRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeletePricingRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePricingRuleRequest` | `deletePricingRuleRequestSchema` | `src/models/delete-pricing-rule-request.ts` |
| `DeletePricingRuleOutput` | `deletePricingRuleOutputSchema` | `src/models/delete-pricing-rule-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### deleteQueuedSavingsPlan

- **Server**: `serverSavingsplansRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteQueuedSavingsPlan(request?: Operations.DeleteQueuedSavingsPlanRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteQueuedSavingsPlanError>`
- **Wire**: `POST /DeleteQueuedSavingsPlan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DeleteQueuedSavingsPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"savingsplansResourceNotFoundException"` [404] `SavingsplansResourceNotFoundException` · `"savingsplansServiceQuotaExceededException"` [402] `SavingsplansServiceQuotaExceededException` · `"savingsplansValidationException"` [400] `SavingsplansValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteQueuedSavingsPlanRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteQueuedSavingsPlanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteQueuedSavingsPlanRequest` | `deleteQueuedSavingsPlanRequestSchema` | `src/models/delete-queued-savings-plan-request.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `SavingsplansResourceNotFoundException` | `savingsplansResourceNotFoundExceptionSchema` | `src/models/savingsplans-resource-not-found-exception.ts` |
| `SavingsplansServiceQuotaExceededException` | `savingsplansServiceQuotaExceededExceptionSchema` | `src/models/savingsplans-service-quota-exceeded-exception.ts` |
| `SavingsplansValidationException` | `savingsplansValidationExceptionSchema` | `src/models/savingsplans-validation-exception.ts` |

### deleteSupplementalTaxRegistration

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSupplementalTaxRegistration(request?: Operations.DeleteSupplementalTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteSupplementalTaxRegistrationError>`
- **Wire**: `POST /DeleteSupplementalTaxRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DeleteSupplementalTaxRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxConflictException"` [409] `TaxConflictException` · `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteSupplementalTaxRegistrationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteSupplementalTaxRegistrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSupplementalTaxRegistrationRequest` | `deleteSupplementalTaxRegistrationRequestSchema` | `src/models/delete-supplemental-tax-registration-request.ts` |
| `TaxConflictException` | `taxConflictExceptionSchema` | `src/models/tax-conflict-exception.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### deleteTaxRegistration

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteTaxRegistration(request?: Operations.DeleteTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.DeleteTaxRegistrationError>`
- **Wire**: `POST /DeleteTaxRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DeleteTaxRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxConflictException"` [409] `TaxConflictException` · `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteTaxRegistrationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteTaxRegistrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteTaxRegistrationRequest` | `deleteTaxRegistrationRequestSchema` | `src/models/delete-tax-registration-request.ts` |
| `TaxConflictException` | `taxConflictExceptionSchema` | `src/models/tax-conflict-exception.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### describeBudgetActionHistories

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeBudgetActionHistories(request: Operations.DescribeBudgetActionHistoriesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeBudgetActionHistoriesError>`
- **Wire**: `POST /#DescribeBudgetActionHistories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DescribeBudgetActionHistoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeBudgetActionHistoriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBudgetActionHistories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBudgetActionHistories` | `xAmzTargetDescribeBudgetActionHistoriesSchema` | `src/models/xamz-target-describe-budget-action-histories.ts` |

### describeBudgetNotificationsForAccount

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeBudgetNotificationsForAccount(request: Operations.DescribeBudgetNotificationsForAccountRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeBudgetNotificationsForAccountError>`
- **Wire**: `POST /#DescribeBudgetNotificationsForAccount`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DescribeBudgetNotificationsForAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeBudgetNotificationsForAccountRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBudgetNotificationsForAccount` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBudgetNotificationsForAccount` | `xAmzTargetDescribeBudgetNotificationsForAccountSchema` | `src/models/xamz-target-describe-budget-notifications-for-account.ts` |

### describeBudgetPerformanceHistory

- **Server**: `defaultAwsCostExplorerServiceBudgetActionsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeBudgetPerformanceHistory(request: Operations.DescribeBudgetPerformanceHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeBudgetPerformanceHistoryError>`
- **Wire**: `POST /#DescribeBudgetPerformanceHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DescribeBudgetPerformanceHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeBudgetPerformanceHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeBudgetPerformanceHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeBudgetPerformanceHistory` | `xAmzTargetDescribeBudgetPerformanceHistorySchema` | `src/models/xamz-target-describe-budget-performance-history.ts` |

### describeSavingsPlanRates

- **Server**: `serverSavingsplansRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSavingsPlanRates(request?: Operations.DescribeSavingsPlanRatesRequestParams, options?: RequestOptions): ApiPromise<DescribeSavingsPlanRatesResponse, Operations.DescribeSavingsPlanRatesError>`
- **Wire**: `POST /DescribeSavingsPlanRates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeSavingsPlanRatesResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DescribeSavingsPlanRatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"savingsplansResourceNotFoundException"` [404] `SavingsplansResourceNotFoundException` · `"savingsplansValidationException"` [400] `SavingsplansValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeSavingsPlanRatesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeSavingsPlanRatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSavingsPlanRatesRequest` | `describeSavingsPlanRatesRequestSchema` | `src/models/describe-savings-plan-rates-request.ts` |
| `DescribeSavingsPlanRatesResponse` | `describeSavingsPlanRatesResponseSchema` | `src/models/describe-savings-plan-rates-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `SavingsplansResourceNotFoundException` | `savingsplansResourceNotFoundExceptionSchema` | `src/models/savingsplans-resource-not-found-exception.ts` |
| `SavingsplansValidationException` | `savingsplansValidationExceptionSchema` | `src/models/savingsplans-validation-exception.ts` |

### describeSavingsPlans

- **Server**: `serverSavingsplansRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSavingsPlans(request?: Operations.DescribeSavingsPlansRequestParams, options?: RequestOptions): ApiPromise<DescribeSavingsPlansResponse, Operations.DescribeSavingsPlansError>`
- **Wire**: `POST /DescribeSavingsPlans`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeSavingsPlansResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DescribeSavingsPlansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"savingsplansValidationException"` [400] `SavingsplansValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeSavingsPlansRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeSavingsPlansRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSavingsPlansRequest` | `describeSavingsPlansRequestSchema` | `src/models/describe-savings-plans-request.ts` |
| `DescribeSavingsPlansResponse` | `describeSavingsPlansResponseSchema` | `src/models/describe-savings-plans-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `SavingsplansValidationException` | `savingsplansValidationExceptionSchema` | `src/models/savingsplans-validation-exception.ts` |

### describeSavingsPlansOfferingRates

- **Server**: `serverSavingsplansRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSavingsPlansOfferingRates(request?: Operations.DescribeSavingsPlansOfferingRatesRequestParams, options?: RequestOptions): ApiPromise<DescribeSavingsPlansOfferingRatesResponse, Operations.DescribeSavingsPlansOfferingRatesError>`
- **Wire**: `POST /DescribeSavingsPlansOfferingRates`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeSavingsPlansOfferingRatesResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DescribeSavingsPlansOfferingRatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"savingsplansValidationException"` [400] `SavingsplansValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeSavingsPlansOfferingRatesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeSavingsPlansOfferingRatesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSavingsPlansOfferingRatesRequest` | `describeSavingsPlansOfferingRatesRequestSchema` | `src/models/describe-savings-plans-offering-rates-request.ts` |
| `DescribeSavingsPlansOfferingRatesResponse` | `describeSavingsPlansOfferingRatesResponseSchema` | `src/models/describe-savings-plans-offering-rates-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `SavingsplansValidationException` | `savingsplansValidationExceptionSchema` | `src/models/savingsplans-validation-exception.ts` |

### describeSavingsPlansOfferings

- **Server**: `serverSavingsplansRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSavingsPlansOfferings(request?: Operations.DescribeSavingsPlansOfferingsRequestParams, options?: RequestOptions): ApiPromise<DescribeSavingsPlansOfferingsResponse, Operations.DescribeSavingsPlansOfferingsError>`
- **Wire**: `POST /DescribeSavingsPlansOfferings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeSavingsPlansOfferingsResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DescribeSavingsPlansOfferingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"savingsplansValidationException"` [400] `SavingsplansValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeSavingsPlansOfferingsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DescribeSavingsPlansOfferingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeSavingsPlansOfferingsRequest` | `describeSavingsPlansOfferingsRequestSchema` | `src/models/describe-savings-plans-offerings-request.ts` |
| `DescribeSavingsPlansOfferingsResponse` | `describeSavingsPlansOfferingsResponseSchema` | `src/models/describe-savings-plans-offerings-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `SavingsplansValidationException` | `savingsplansValidationExceptionSchema` | `src/models/savingsplans-validation-exception.ts` |

### describeServices

- **Server**: `serverApiPricingRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeServices(request: Operations.DescribeServicesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeServicesError>`
- **Wire**: `POST /#DescribeServices`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DescribeServicesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeServicesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeServices` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeServices` | `xAmzTargetDescribeServicesSchema` | `src/models/xamz-target-describe-services.ts` |

### disassociateAccounts

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateAccounts(request?: Operations.DisassociateAccountsRequestParams, options?: RequestOptions): ApiPromise<DisassociateAccountsOutput, Operations.DisassociateAccountsError>`
- **Wire**: `POST /disassociate-accounts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateAccountsOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DisassociateAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociateAccountsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisassociateAccountsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateAccountsRequest` | `disassociateAccountsRequestSchema` | `src/models/disassociate-accounts-request.ts` |
| `DisassociateAccountsOutput` | `disassociateAccountsOutputSchema` | `src/models/disassociate-accounts-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### disassociatePricingRules

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociatePricingRules(request?: Operations.DisassociatePricingRulesRequestParams, options?: RequestOptions): ApiPromise<DisassociatePricingRulesOutput, Operations.DisassociatePricingRulesError>`
- **Wire**: `PUT /disassociate-pricing-rules`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociatePricingRulesOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.DisassociatePricingRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DisassociatePricingRulesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisassociatePricingRulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociatePricingRulesRequest` | `disassociatePricingRulesRequestSchema` | `src/models/disassociate-pricing-rules-request.ts` |
| `DisassociatePricingRulesOutput` | `disassociatePricingRulesOutputSchema` | `src/models/disassociate-pricing-rules-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### getAccountActivity

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAccountActivity(request: Operations.GetAccountActivityRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAccountActivityError>`
- **Wire**: `POST /#GetAccountActivity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetAccountActivityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAccountActivityRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAccountActivity` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAccountActivity` | `xAmzTargetGetAccountActivitySchema` | `src/models/xamz-target-get-account-activity.ts` |

### getAccountPlanState

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAccountPlanState(request: Operations.GetAccountPlanStateRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetAccountPlanStateError>`
- **Wire**: `POST /#GetAccountPlanState`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetAccountPlanStateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAccountPlanStateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAccountPlanState` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAccountPlanState` | `xAmzTargetGetAccountPlanStateSchema` | `src/models/xamz-target-get-account-plan-state.ts` |

### getApproximateUsageRecords

- **Signature**: `getApproximateUsageRecords(request: Operations.GetApproximateUsageRecordsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetApproximateUsageRecordsError>`
- **Wire**: `POST /#GetApproximateUsageRecords`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetApproximateUsageRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetApproximateUsageRecordsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetApproximateUsageRecords` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetApproximateUsageRecords` | `xAmzTargetGetApproximateUsageRecordsSchema` | `src/models/xamz-target-get-approximate-usage-records.ts` |

### getAttributeValues

- **Server**: `serverApiPricingRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAttributeValues(request: Operations.GetAttributeValuesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAttributeValuesError>`
- **Wire**: `POST /#GetAttributeValues`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetAttributeValuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAttributeValuesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAttributeValues` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAttributeValues` | `xAmzTargetGetAttributeValuesSchema` | `src/models/xamz-target-get-attribute-values.ts` |

### getBillingGroupCostReport

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBillingGroupCostReport(request?: Operations.GetBillingGroupCostReportRequestParams, options?: RequestOptions): ApiPromise<GetBillingGroupCostReportOutput, Operations.GetBillingGroupCostReportError>`
- **Wire**: `POST /get-billing-group-cost-report`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBillingGroupCostReportOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetBillingGroupCostReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetBillingGroupCostReportRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetBillingGroupCostReportRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBillingGroupCostReportRequest` | `getBillingGroupCostReportRequestSchema` | `src/models/get-billing-group-cost-report-request.ts` |
| `GetBillingGroupCostReportOutput` | `getBillingGroupCostReportOutputSchema` | `src/models/get-billing-group-cost-report-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### getBillingPreferences

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBillingPreferences(request: Operations.GetBillingPreferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetBillingPreferencesError>`
- **Wire**: `POST /#GetBillingPreferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetBillingPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetBillingPreferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetBillingPreferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetBillingPreferences` | `xAmzTargetGetBillingPreferencesSchema` | `src/models/xamz-target-get-billing-preferences.ts` |

### getBillingTransferPreference

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getBillingTransferPreference(request?: Operations.GetBillingTransferPreferenceRequestParams, options?: RequestOptions): ApiPromise<GetBillingTransferPreferenceOutput, Operations.GetBillingTransferPreferenceError>`
- **Wire**: `POST /get-billing-transfer-preference`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetBillingTransferPreferenceOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetBillingTransferPreferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetBillingTransferPreferenceRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetBillingTransferPreferenceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBillingTransferPreferenceRequest` | `getBillingTransferPreferenceRequestSchema` | `src/models/get-billing-transfer-preference-request.ts` |
| `GetBillingTransferPreferenceOutput` | `getBillingTransferPreferenceOutputSchema` | `src/models/get-billing-transfer-preference-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### getCommitmentPurchaseAnalysis

- **Signature**: `getCommitmentPurchaseAnalysis(request: Operations.GetCommitmentPurchaseAnalysisRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetCommitmentPurchaseAnalysisError>`
- **Wire**: `POST /#GetCommitmentPurchaseAnalysis`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetCommitmentPurchaseAnalysisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCommitmentPurchaseAnalysisRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCommitmentPurchaseAnalysis` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCommitmentPurchaseAnalysis` | `xAmzTargetGetCommitmentPurchaseAnalysisSchema` | `src/models/xamz-target-get-commitment-purchase-analysis.ts` |

### getContractInformation

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getContractInformation(request: Operations.GetContractInformationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetContractInformationError>`
- **Wire**: `POST /#GetContractInformation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetContractInformationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetContractInformationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContractInformation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContractInformation` | `xAmzTargetGetContractInformationSchema` | `src/models/xamz-target-get-contract-information.ts` |

### getCostAndUsageComparisons

- **Signature**: `getCostAndUsageComparisons(request: Operations.GetCostAndUsageComparisonsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetCostAndUsageComparisonsError>`
- **Wire**: `POST /#GetCostAndUsageComparisons`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetCostAndUsageComparisonsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCostAndUsageComparisonsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCostAndUsageComparisons` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCostAndUsageComparisons` | `xAmzTargetGetCostAndUsageComparisonsSchema` | `src/models/xamz-target-get-cost-and-usage-comparisons.ts` |

### getCostComparisonDrivers

- **Signature**: `getCostComparisonDrivers(request: Operations.GetCostComparisonDriversRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetCostComparisonDriversError>`
- **Wire**: `POST /#GetCostComparisonDrivers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetCostComparisonDriversError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCostComparisonDriversRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCostComparisonDrivers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCostComparisonDrivers` | `xAmzTargetGetCostComparisonDriversSchema` | `src/models/xamz-target-get-cost-comparison-drivers.ts` |

### getCreditAllocationHistory

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCreditAllocationHistory(request: Operations.GetCreditAllocationHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetCreditAllocationHistoryError>`
- **Wire**: `POST /#GetCreditAllocationHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetCreditAllocationHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCreditAllocationHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCreditAllocationHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCreditAllocationHistory` | `xAmzTargetGetCreditAllocationHistorySchema` | `src/models/xamz-target-get-credit-allocation-history.ts` |

### getCredits

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCredits(request: Operations.GetCreditsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetCreditsError>`
- **Wire**: `POST /#GetCredits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetCreditsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetCreditsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetCredits` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetCredits` | `xAmzTargetGetCreditsSchema` | `src/models/xamz-target-get-credits.ts` |

### getEnterpriseSupportChargeSummary

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEnterpriseSupportChargeSummary(request: Operations.GetEnterpriseSupportChargeSummaryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetEnterpriseSupportChargeSummaryError>`
- **Wire**: `POST /#GetEnterpriseSupportChargeSummary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetEnterpriseSupportChargeSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEnterpriseSupportChargeSummaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEnterpriseSupportChargeSummary` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEnterpriseSupportChargeSummary` | `xAmzTargetGetEnterpriseSupportChargeSummarySchema` | `src/models/xamz-target-get-enterprise-support-charge-summary.ts` |

### getEnterpriseSupportContractDetails

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getEnterpriseSupportContractDetails(request: Operations.GetEnterpriseSupportContractDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetEnterpriseSupportContractDetailsError>`
- **Wire**: `POST /#GetEnterpriseSupportContractDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetEnterpriseSupportContractDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetEnterpriseSupportContractDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetEnterpriseSupportContractDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetEnterpriseSupportContractDetails` | `xAmzTargetGetEnterpriseSupportContractDetailsSchema` | `src/models/xamz-target-get-enterprise-support-contract-details.ts` |

### getExecution

- **Server**: `defaultAwsCostExplorerServiceExportApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getExecution(request: Operations.GetExecutionRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetExecutionError>`
- **Wire**: `POST /#GetExecution`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetExecutionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetExecutionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetExecution` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetExecution` | `xAmzTargetGetExecutionSchema` | `src/models/xamz-target-get-execution.ts` |

### getFreeTierUsage

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getFreeTierUsage(request: Operations.GetFreeTierUsageRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetFreeTierUsageError>`
- **Wire**: `POST /#GetFreeTierUsage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetFreeTierUsageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetFreeTierUsageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetFreeTierUsage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetFreeTierUsage` | `xAmzTargetGetFreeTierUsageSchema` | `src/models/xamz-target-get-free-tier-usage.ts` |

### getInvoicePdf

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getInvoicePdf(request: Operations.GetInvoicePdfRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetInvoicePdfError>`
- **Wire**: `POST /#GetInvoicePDF`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetInvoicePdfError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetInvoicePdfRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetInvoicePdf` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetInvoicePdf` | `xAmzTargetGetInvoicePdfSchema` | `src/models/xamz-target-get-invoice-pdf.ts` |

### getPreferences

- **Server**: `septenary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPreferences(request: Operations.GetPreferencesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetPreferencesError>`
- **Wire**: `POST /#GetPreferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPreferencesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPreferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPreferences` | `xAmzTargetGetPreferencesSchema` | `src/models/xamz-target-get-preferences.ts` |

### getPriceListFileUrl

- **Server**: `serverApiPricingRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getPriceListFileUrl(request: Operations.GetPriceListFileUrlRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetPriceListFileUrlError>`
- **Wire**: `POST /#GetPriceListFileUrl`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetPriceListFileUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPriceListFileUrlRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetPriceListFileUrl` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetPriceListFileUrl` | `xAmzTargetGetPriceListFileUrlSchema` | `src/models/xamz-target-get-price-list-file-url.ts` |

### getProducts

- **Server**: `serverApiPricingRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getProducts(request: Operations.GetProductsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetProductsError>`
- **Wire**: `POST /#GetProducts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetProductsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetProductsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetProducts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetProducts` | `xAmzTargetGetProductsSchema` | `src/models/xamz-target-get-products.ts` |

### getReservationCoverage

- **Signature**: `getReservationCoverage(request: Operations.GetReservationCoverageRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetReservationCoverageError>`
- **Wire**: `POST /#GetReservationCoverage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetReservationCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetReservationCoverageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetReservationCoverage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetReservationCoverage` | `xAmzTargetGetReservationCoverageSchema` | `src/models/xamz-target-get-reservation-coverage.ts` |

### getReservationUtilization

- **Signature**: `getReservationUtilization(request: Operations.GetReservationUtilizationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetReservationUtilizationError>`
- **Wire**: `POST /#GetReservationUtilization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetReservationUtilizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetReservationUtilizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetReservationUtilization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetReservationUtilization` | `xAmzTargetGetReservationUtilizationSchema` | `src/models/xamz-target-get-reservation-utilization.ts` |

### getResourcePolicy

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getResourcePolicy(request: Operations.GetResourcePolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetResourcePolicyError>`
- **Wire**: `POST /#GetResourcePolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetResourcePolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetResourcePolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetResourcePolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetResourcePolicy` | `xAmzTargetGetResourcePolicySchema` | `src/models/xamz-target-get-resource-policy.ts` |

### getSavingsPlanPurchaseRecommendationDetails

- **Signature**: `getSavingsPlanPurchaseRecommendationDetails(request: Operations.GetSavingsPlanPurchaseRecommendationDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetSavingsPlanPurchaseRecommendationDetailsError>`
- **Wire**: `POST /#GetSavingsPlanPurchaseRecommendationDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetSavingsPlanPurchaseRecommendationDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSavingsPlanPurchaseRecommendationDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSavingsPlanPurchaseRecommendationDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSavingsPlanPurchaseRecommendationDetails` | `xAmzTargetGetSavingsPlanPurchaseRecommendationDetailsSchema` | `src/models/xamz-target-get-savings-plan-purchase-recommendation-details.ts` |

### getSavingsPlansCoverage

- **Signature**: `getSavingsPlansCoverage(request: Operations.GetSavingsPlansCoverageRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetSavingsPlansCoverageError>`
- **Wire**: `POST /#GetSavingsPlansCoverage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetSavingsPlansCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSavingsPlansCoverageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSavingsPlansCoverage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSavingsPlansCoverage` | `xAmzTargetGetSavingsPlansCoverageSchema` | `src/models/xamz-target-get-savings-plans-coverage.ts` |

### getSavingsPlansUtilization

- **Signature**: `getSavingsPlansUtilization(request: Operations.GetSavingsPlansUtilizationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetSavingsPlansUtilizationError>`
- **Wire**: `POST /#GetSavingsPlansUtilization`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetSavingsPlansUtilizationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSavingsPlansUtilizationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSavingsPlansUtilization` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSavingsPlansUtilization` | `xAmzTargetGetSavingsPlansUtilizationSchema` | `src/models/xamz-target-get-savings-plans-utilization.ts` |

### getSavingsPlansUtilizationDetails

- **Signature**: `getSavingsPlansUtilizationDetails(request: Operations.GetSavingsPlansUtilizationDetailsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetSavingsPlansUtilizationDetailsError>`
- **Wire**: `POST /#GetSavingsPlansUtilizationDetails`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetSavingsPlansUtilizationDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSavingsPlansUtilizationDetailsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSavingsPlansUtilizationDetails` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSavingsPlansUtilizationDetails` | `xAmzTargetGetSavingsPlansUtilizationDetailsSchema` | `src/models/xamz-target-get-savings-plans-utilization-details.ts` |

### getTable

- **Server**: `defaultAwsCostExplorerServiceExportApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTable(request: Operations.GetTableRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetTableError>`
- **Wire**: `POST /#GetTable`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetTableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTableRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTable` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTable` | `xAmzTargetGetTableSchema` | `src/models/xamz-target-get-table.ts` |

### getTaxExemptionTypes

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTaxExemptionTypes(options?: RequestOptions): ApiPromise<GetTaxExemptionTypesResponse, Operations.GetTaxExemptionTypesError>`
- **Wire**: `POST /GetTaxExemptionTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetTaxExemptionTypesResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetTaxExemptionTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTaxExemptionTypesResponse` | `getTaxExemptionTypesResponseSchema` | `src/models/get-tax-exemption-types-response.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### getTaxInheritance

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTaxInheritance(options?: RequestOptions): ApiPromise<GetTaxInheritanceResponse, Operations.GetTaxInheritanceError>`
- **Wire**: `POST /GetTaxInheritance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetTaxInheritanceResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetTaxInheritanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTaxInheritanceResponse` | `getTaxInheritanceResponseSchema` | `src/models/get-tax-inheritance-response.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### getTaxRegistration

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTaxRegistration(request?: Operations.GetTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise<GetTaxRegistrationResponse, Operations.GetTaxRegistrationError>`
- **Wire**: `POST /GetTaxRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetTaxRegistrationResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetTaxRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTaxRegistrationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetTaxRegistrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTaxRegistrationRequest` | `getTaxRegistrationRequestSchema` | `src/models/get-tax-registration-request.ts` |
| `GetTaxRegistrationResponse` | `getTaxRegistrationResponseSchema` | `src/models/get-tax-registration-response.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### getTaxRegistrationDocument

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTaxRegistrationDocument(request?: Operations.GetTaxRegistrationDocumentRequestParams, options?: RequestOptions): ApiPromise<GetTaxRegistrationDocumentResponse, Operations.GetTaxRegistrationDocumentError>`
- **Wire**: `POST /GetTaxRegistrationDocument`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetTaxRegistrationDocumentResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.GetTaxRegistrationDocumentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTaxRegistrationDocumentRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetTaxRegistrationDocumentRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTaxRegistrationDocumentRequest` | `getTaxRegistrationDocumentRequestSchema` | `src/models/get-tax-registration-document-request.ts` |
| `GetTaxRegistrationDocumentResponse` | `getTaxRegistrationDocumentResponseSchema` | `src/models/get-tax-registration-document-response.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### listAccountActivities

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAccountActivities(request: Operations.ListAccountActivitiesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAccountActivitiesError>`
- **Wire**: `POST /#ListAccountActivities`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListAccountActivitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAccountActivitiesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAccountActivities` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAccountActivities` | `xAmzTargetListAccountActivitiesSchema` | `src/models/xamz-target-list-account-activities.ts` |

### listAccountAssociations

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAccountAssociations(request?: Operations.ListAccountAssociationsRequestParams, options?: RequestOptions): ApiPromise<ListAccountAssociationsOutput, Operations.ListAccountAssociationsError>`
- **Wire**: `POST /list-account-associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAccountAssociationsOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListAccountAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAccountAssociationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListAccountAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAccountAssociationsRequest` | `listAccountAssociationsRequestSchema` | `src/models/list-account-associations-request.ts` |
| `ListAccountAssociationsOutput` | `listAccountAssociationsOutputSchema` | `src/models/list-account-associations-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listBillEstimateCommitments

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillEstimateCommitments(request: Operations.ListBillEstimateCommitmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListBillEstimateCommitmentsError>`
- **Wire**: `POST /#ListBillEstimateCommitments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListBillEstimateCommitmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBillEstimateCommitmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillEstimateCommitments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillEstimateCommitments` | `xAmzTargetListBillEstimateCommitmentsSchema` | `src/models/xamz-target-list-bill-estimate-commitments.ts` |

### listBillEstimateInputCommitmentModifications

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillEstimateInputCommitmentModifications(request: Operations.ListBillEstimateInputCommitmentModificationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListBillEstimateInputCommitmentModificationsError>`
- **Wire**: `POST /#ListBillEstimateInputCommitmentModifications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListBillEstimateInputCommitmentModificationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBillEstimateInputCommitmentModificationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillEstimateInputCommitmentModifications` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillEstimateInputCommitmentModifications` | `xAmzTargetListBillEstimateInputCommitmentModificationsSchema` | `src/models/xamz-target-list-bill-estimate-input-commitment-modifications.ts` |

### listBillEstimateInputUsageModifications

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillEstimateInputUsageModifications(request: Operations.ListBillEstimateInputUsageModificationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListBillEstimateInputUsageModificationsError>`
- **Wire**: `POST /#ListBillEstimateInputUsageModifications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListBillEstimateInputUsageModificationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBillEstimateInputUsageModificationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillEstimateInputUsageModifications` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillEstimateInputUsageModifications` | `xAmzTargetListBillEstimateInputUsageModificationsSchema` | `src/models/xamz-target-list-bill-estimate-input-usage-modifications.ts` |

### listBillEstimateLineItems

- **Server**: `defaultAwsCostExplorerServiceBillEstimateApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillEstimateLineItems(request: Operations.ListBillEstimateLineItemsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListBillEstimateLineItemsError>`
- **Wire**: `POST /#ListBillEstimateLineItems`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListBillEstimateLineItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBillEstimateLineItemsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillEstimateLineItems` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillEstimateLineItems` | `xAmzTargetListBillEstimateLineItemsSchema` | `src/models/xamz-target-list-bill-estimate-line-items.ts` |

### listBillingGroupCostReports

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillingGroupCostReports(request?: Operations.ListBillingGroupCostReportsRequestParams, options?: RequestOptions): ApiPromise<ListBillingGroupCostReportsOutput, Operations.ListBillingGroupCostReportsError>`
- **Wire**: `POST /list-billing-group-cost-reports`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListBillingGroupCostReportsOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListBillingGroupCostReportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBillingGroupCostReportsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListBillingGroupCostReportsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBillingGroupCostReportsRequest` | `listBillingGroupCostReportsRequestSchema` | `src/models/list-billing-group-cost-reports-request.ts` |
| `ListBillingGroupCostReportsOutput` | `listBillingGroupCostReportsOutputSchema` | `src/models/list-billing-group-cost-reports-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listBillingGroups

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillingGroups(request?: Operations.ListBillingGroupsRequestParams, options?: RequestOptions): ApiPromise<ListBillingGroupsOutput, Operations.ListBillingGroupsError>`
- **Wire**: `POST /list-billing-groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListBillingGroupsOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListBillingGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBillingGroupsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListBillingGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBillingGroupsRequest` | `listBillingGroupsRequestSchema` | `src/models/list-billing-groups-request.ts` |
| `ListBillingGroupsOutput` | `listBillingGroupsOutputSchema` | `src/models/list-billing-groups-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listBillingViewSegments

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBillingViewSegments(request: Operations.ListBillingViewSegmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListBillingViewSegmentsError>`
- **Wire**: `POST /#ListBillingViewSegments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListBillingViewSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBillingViewSegmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBillingViewSegments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBillingViewSegments` | `xAmzTargetListBillingViewSegmentsSchema` | `src/models/xamz-target-list-billing-view-segments.ts` |

### listBusinessSupportAccountCharges

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBusinessSupportAccountCharges(request: Operations.ListBusinessSupportAccountChargesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListBusinessSupportAccountChargesError>`
- **Wire**: `POST /#ListBusinessSupportAccountCharges`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListBusinessSupportAccountChargesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBusinessSupportAccountChargesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBusinessSupportAccountCharges` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBusinessSupportAccountCharges` | `xAmzTargetListBusinessSupportAccountChargesSchema` | `src/models/xamz-target-list-business-support-account-charges.ts` |

### listBusinessSupportSubscriptionHistory

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listBusinessSupportSubscriptionHistory(request: Operations.ListBusinessSupportSubscriptionHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListBusinessSupportSubscriptionHistoryError>`
- **Wire**: `POST /#ListBusinessSupportSubscriptionHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListBusinessSupportSubscriptionHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBusinessSupportSubscriptionHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListBusinessSupportSubscriptionHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListBusinessSupportSubscriptionHistory` | `xAmzTargetListBusinessSupportSubscriptionHistorySchema` | `src/models/xamz-target-list-business-support-subscription-history.ts` |

### listCommitmentPurchaseAnalyses

- **Signature**: `listCommitmentPurchaseAnalyses(request: Operations.ListCommitmentPurchaseAnalysesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListCommitmentPurchaseAnalysesError>`
- **Wire**: `POST /#ListCommitmentPurchaseAnalyses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListCommitmentPurchaseAnalysesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCommitmentPurchaseAnalysesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCommitmentPurchaseAnalyses` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCommitmentPurchaseAnalyses` | `xAmzTargetListCommitmentPurchaseAnalysesSchema` | `src/models/xamz-target-list-commitment-purchase-analyses.ts` |

### listContractualInvestmentSummaries

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listContractualInvestmentSummaries(request: Operations.ListContractualInvestmentSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListContractualInvestmentSummariesError>`
- **Wire**: `POST /#ListContractualInvestmentSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListContractualInvestmentSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListContractualInvestmentSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContractualInvestmentSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContractualInvestmentSummaries` | `xAmzTargetListContractualInvestmentSummariesSchema` | `src/models/xamz-target-list-contractual-investment-summaries.ts` |

### listContractualInvestments

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listContractualInvestments(request: Operations.ListContractualInvestmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListContractualInvestmentsError>`
- **Wire**: `POST /#ListContractualInvestments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListContractualInvestmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListContractualInvestmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContractualInvestments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContractualInvestments` | `xAmzTargetListContractualInvestmentsSchema` | `src/models/xamz-target-list-contractual-investments.ts` |

### listCostAllocationTagBackfillHistory

- **Signature**: `listCostAllocationTagBackfillHistory(request: Operations.ListCostAllocationTagBackfillHistoryRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListCostAllocationTagBackfillHistoryError>`
- **Wire**: `POST /#ListCostAllocationTagBackfillHistory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListCostAllocationTagBackfillHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCostAllocationTagBackfillHistoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCostAllocationTagBackfillHistory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCostAllocationTagBackfillHistory` | `xAmzTargetListCostAllocationTagBackfillHistorySchema` | `src/models/xamz-target-list-cost-allocation-tag-backfill-history.ts` |

### listCostCategoryResourceAssociations

- **Signature**: `listCostCategoryResourceAssociations(request: Operations.ListCostCategoryResourceAssociationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListCostCategoryResourceAssociationsError>`
- **Wire**: `POST /#ListCostCategoryResourceAssociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListCostCategoryResourceAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCostCategoryResourceAssociationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCostCategoryResourceAssociations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCostCategoryResourceAssociations` | `xAmzTargetListCostCategoryResourceAssociationsSchema` | `src/models/xamz-target-list-cost-category-resource-associations.ts` |

### listCustomLineItemVersions

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCustomLineItemVersions(request?: Operations.ListCustomLineItemVersionsRequestParams, options?: RequestOptions): ApiPromise<ListCustomLineItemVersionsOutput, Operations.ListCustomLineItemVersionsError>`
- **Wire**: `POST /list-custom-line-item-versions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCustomLineItemVersionsOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListCustomLineItemVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCustomLineItemVersionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListCustomLineItemVersionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCustomLineItemVersionsRequest` | `listCustomLineItemVersionsRequestSchema` | `src/models/list-custom-line-item-versions-request.ts` |
| `ListCustomLineItemVersionsOutput` | `listCustomLineItemVersionsOutputSchema` | `src/models/list-custom-line-item-versions-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listCustomLineItems

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCustomLineItems(request?: Operations.ListCustomLineItemsRequestParams, options?: RequestOptions): ApiPromise<ListCustomLineItemsOutput, Operations.ListCustomLineItemsError>`
- **Wire**: `POST /list-custom-line-items`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCustomLineItemsOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListCustomLineItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCustomLineItemsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListCustomLineItemsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCustomLineItemsRequest` | `listCustomLineItemsRequestSchema` | `src/models/list-custom-line-items-request.ts` |
| `ListCustomLineItemsOutput` | `listCustomLineItemsOutputSchema` | `src/models/list-custom-line-items-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listEfficiencyMetrics

- **Server**: `septenary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEfficiencyMetrics(request: Operations.ListEfficiencyMetricsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListEfficiencyMetricsError>`
- **Wire**: `POST /#ListEfficiencyMetrics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListEfficiencyMetricsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEfficiencyMetricsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEfficiencyMetrics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEfficiencyMetrics` | `xAmzTargetListEfficiencyMetricsSchema` | `src/models/xamz-target-list-efficiency-metrics.ts` |

### listEnrollmentStatuses

- **Server**: `septenary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEnrollmentStatuses(request: Operations.ListEnrollmentStatusesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListEnrollmentStatusesError>`
- **Wire**: `POST /#ListEnrollmentStatuses`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListEnrollmentStatusesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEnrollmentStatusesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEnrollmentStatuses` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEnrollmentStatuses` | `xAmzTargetListEnrollmentStatusesSchema` | `src/models/xamz-target-list-enrollment-statuses.ts` |

### listEnterpriseSupportLinkedAccountCharges

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEnterpriseSupportLinkedAccountCharges(request: Operations.ListEnterpriseSupportLinkedAccountChargesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListEnterpriseSupportLinkedAccountChargesError>`
- **Wire**: `POST /#ListEnterpriseSupportLinkedAccountCharges`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListEnterpriseSupportLinkedAccountChargesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEnterpriseSupportLinkedAccountChargesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEnterpriseSupportLinkedAccountCharges` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEnterpriseSupportLinkedAccountCharges` | `xAmzTargetListEnterpriseSupportLinkedAccountChargesSchema` | `src/models/xamz-target-list-enterprise-support-linked-account-charges.ts` |

### listExecutions

- **Server**: `defaultAwsCostExplorerServiceExportApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listExecutions(request: Operations.ListExecutionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListExecutionsError>`
- **Wire**: `POST /#ListExecutions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListExecutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListExecutionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListExecutions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListExecutions` | `xAmzTargetListExecutionsSchema` | `src/models/xamz-target-list-executions.ts` |

### listInvoiceSummaries

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listInvoiceSummaries(request: Operations.ListInvoiceSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListInvoiceSummariesError>`
- **Wire**: `POST /#ListInvoiceSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListInvoiceSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListInvoiceSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListInvoiceSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListInvoiceSummaries` | `xAmzTargetListInvoiceSummariesSchema` | `src/models/xamz-target-list-invoice-summaries.ts` |

### listPriceLists

- **Server**: `serverApiPricingRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPriceLists(request: Operations.ListPriceListsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListPriceListsError>`
- **Wire**: `POST /#ListPriceLists`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListPriceListsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPriceListsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPriceLists` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPriceLists` | `xAmzTargetListPriceListsSchema` | `src/models/xamz-target-list-price-lists.ts` |

### listPricingPlans

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPricingPlans(request?: Operations.ListPricingPlansRequestParams, options?: RequestOptions): ApiPromise<ListPricingPlansOutput, Operations.ListPricingPlansError>`
- **Wire**: `POST /list-pricing-plans`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPricingPlansOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListPricingPlansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPricingPlansRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListPricingPlansRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPricingPlansRequest` | `listPricingPlansRequestSchema` | `src/models/list-pricing-plans-request.ts` |
| `ListPricingPlansOutput` | `listPricingPlansOutputSchema` | `src/models/list-pricing-plans-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listPricingPlansAssociatedWithPricingRule

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPricingPlansAssociatedWithPricingRule(request?: Operations.ListPricingPlansAssociatedWithPricingRuleRequestParams, options?: RequestOptions): ApiPromise<ListPricingPlansAssociatedWithPricingRuleOutput, Operations.ListPricingPlansAssociatedWithPricingRuleError>`
- **Wire**: `POST /list-pricing-plans-associated-with-pricing-rule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPricingPlansAssociatedWithPricingRuleOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListPricingPlansAssociatedWithPricingRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPricingPlansAssociatedWithPricingRuleRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListPricingPlansAssociatedWithPricingRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPricingPlansAssociatedWithPricingRuleRequest` | `listPricingPlansAssociatedWithPricingRuleRequestSchema` | `src/models/list-pricing-plans-associated-with-pricing-rule-request.ts` |
| `ListPricingPlansAssociatedWithPricingRuleOutput` | `listPricingPlansAssociatedWithPricingRuleOutputSchema` | `src/models/list-pricing-plans-associated-with-pricing-rule-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listPricingRules

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPricingRules(request?: Operations.ListPricingRulesRequestParams, options?: RequestOptions): ApiPromise<ListPricingRulesOutput, Operations.ListPricingRulesError>`
- **Wire**: `POST /list-pricing-rules`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPricingRulesOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListPricingRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPricingRulesRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListPricingRulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPricingRulesRequest` | `listPricingRulesRequestSchema` | `src/models/list-pricing-rules-request.ts` |
| `ListPricingRulesOutput` | `listPricingRulesOutputSchema` | `src/models/list-pricing-rules-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listPricingRulesAssociatedToPricingPlan

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listPricingRulesAssociatedToPricingPlan(request?: Operations.ListPricingRulesAssociatedToPricingPlanRequestParams, options?: RequestOptions): ApiPromise<ListPricingRulesAssociatedToPricingPlanOutput, Operations.ListPricingRulesAssociatedToPricingPlanError>`
- **Wire**: `POST /list-pricing-rules-associated-to-pricing-plan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListPricingRulesAssociatedToPricingPlanOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListPricingRulesAssociatedToPricingPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPricingRulesAssociatedToPricingPlanRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListPricingRulesAssociatedToPricingPlanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListPricingRulesAssociatedToPricingPlanRequest` | `listPricingRulesAssociatedToPricingPlanRequestSchema` | `src/models/list-pricing-rules-associated-to-pricing-plan-request.ts` |
| `ListPricingRulesAssociatedToPricingPlanOutput` | `listPricingRulesAssociatedToPricingPlanOutputSchema` | `src/models/list-pricing-rules-associated-to-pricing-plan-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listProcurementPortalSuppliers

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProcurementPortalSuppliers(request: Operations.ListProcurementPortalSuppliersRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListProcurementPortalSuppliersError>`
- **Wire**: `POST /#ListProcurementPortalSuppliers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListProcurementPortalSuppliersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListProcurementPortalSuppliersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProcurementPortalSuppliers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProcurementPortalSuppliers` | `xAmzTargetListProcurementPortalSuppliersSchema` | `src/models/xamz-target-list-procurement-portal-suppliers.ts` |

### listProcurementPortals

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProcurementPortals(request: Operations.ListProcurementPortalsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListProcurementPortalsError>`
- **Wire**: `POST /#ListProcurementPortals`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListProcurementPortalsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListProcurementPortalsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListProcurementPortals` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListProcurementPortals` | `xAmzTargetListProcurementPortalsSchema` | `src/models/xamz-target-list-procurement-portals.ts` |

### listRecommendationSummaries

- **Server**: `septenary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRecommendationSummaries(request: Operations.ListRecommendationSummariesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListRecommendationSummariesError>`
- **Wire**: `POST /#ListRecommendationSummaries`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListRecommendationSummariesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRecommendationSummariesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRecommendationSummaries` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRecommendationSummaries` | `xAmzTargetListRecommendationSummariesSchema` | `src/models/xamz-target-list-recommendation-summaries.ts` |

### listRecommendedActions

- **Server**: `denary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRecommendedActions(request: Operations.ListRecommendedActionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListRecommendedActionsError>`
- **Wire**: `POST /#ListRecommendedActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListRecommendedActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRecommendedActionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRecommendedActions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRecommendedActions` | `xAmzTargetListRecommendedActionsSchema` | `src/models/xamz-target-list-recommended-actions.ts` |

### listResourcesAssociatedToCustomLineItem

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listResourcesAssociatedToCustomLineItem(request?: Operations.ListResourcesAssociatedToCustomLineItemRequestParams, options?: RequestOptions): ApiPromise<ListResourcesAssociatedToCustomLineItemOutput, Operations.ListResourcesAssociatedToCustomLineItemError>`
- **Wire**: `POST /list-resources-associated-to-custom-line-item`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListResourcesAssociatedToCustomLineItemOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListResourcesAssociatedToCustomLineItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListResourcesAssociatedToCustomLineItemRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListResourcesAssociatedToCustomLineItemRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListResourcesAssociatedToCustomLineItemRequest` | `listResourcesAssociatedToCustomLineItemRequestSchema` | `src/models/list-resources-associated-to-custom-line-item-request.ts` |
| `ListResourcesAssociatedToCustomLineItemOutput` | `listResourcesAssociatedToCustomLineItemOutputSchema` | `src/models/list-resources-associated-to-custom-line-item-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### listSavingsPlansPurchaseRecommendationGeneration

- **Signature**: `listSavingsPlansPurchaseRecommendationGeneration(request: Operations.ListSavingsPlansPurchaseRecommendationGenerationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListSavingsPlansPurchaseRecommendationGenerationError>`
- **Wire**: `POST /#ListSavingsPlansPurchaseRecommendationGeneration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListSavingsPlansPurchaseRecommendationGenerationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSavingsPlansPurchaseRecommendationGenerationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSavingsPlansPurchaseRecommendationGeneration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSavingsPlansPurchaseRecommendationGeneration` | `xAmzTargetListSavingsPlansPurchaseRecommendationGenerationSchema` | `src/models/xamz-target-list-savings-plans-purchase-recommendation-generation.ts` |

### listSupplementalTaxRegistrations

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSupplementalTaxRegistrations(request?: Operations.ListSupplementalTaxRegistrationsRequestParams, options?: RequestOptions): ApiPromise<ListSupplementalTaxRegistrationsResponse, Operations.ListSupplementalTaxRegistrationsError>`
- **Wire**: `POST /ListSupplementalTaxRegistrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListSupplementalTaxRegistrationsResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListSupplementalTaxRegistrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListSupplementalTaxRegistrationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListSupplementalTaxRegistrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSupplementalTaxRegistrationsRequest` | `listSupplementalTaxRegistrationsRequestSchema` | `src/models/list-supplemental-tax-registrations-request.ts` |
| `ListSupplementalTaxRegistrationsResponse` | `listSupplementalTaxRegistrationsResponseSchema` | `src/models/list-supplemental-tax-registrations-response.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### listTables

- **Server**: `defaultAwsCostExplorerServiceExportApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTables(request: Operations.ListTablesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListTablesError>`
- **Wire**: `POST /#ListTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTablesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTables` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTables` | `xAmzTargetListTablesSchema` | `src/models/xamz-target-list-tables.ts` |

### listTaxExemptions

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTaxExemptions(request?: Operations.ListTaxExemptionsRequestParams, options?: RequestOptions): ApiPromise<ListTaxExemptionsResponse, Operations.ListTaxExemptionsError>`
- **Wire**: `POST /ListTaxExemptions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListTaxExemptionsResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListTaxExemptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTaxExemptionsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListTaxExemptionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTaxExemptionsRequest` | `listTaxExemptionsRequestSchema` | `src/models/list-tax-exemptions-request.ts` |
| `ListTaxExemptionsResponse` | `listTaxExemptionsResponseSchema` | `src/models/list-tax-exemptions-response.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### listTaxRegistrations

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listTaxRegistrations(request?: Operations.ListTaxRegistrationsRequestParams, options?: RequestOptions): ApiPromise<ListTaxRegistrationsResponse, Operations.ListTaxRegistrationsError>`
- **Wire**: `POST /ListTaxRegistrations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListTaxRegistrationsResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ListTaxRegistrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTaxRegistrationsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListTaxRegistrationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTaxRegistrationsRequest` | `listTaxRegistrationsRequestSchema` | `src/models/list-tax-registrations-request.ts` |
| `ListTaxRegistrationsResponse` | `listTaxRegistrationsResponseSchema` | `src/models/list-tax-registrations-response.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### provideAnomalyFeedback

- **Signature**: `provideAnomalyFeedback(request: Operations.ProvideAnomalyFeedbackRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ProvideAnomalyFeedbackError>`
- **Wire**: `POST /#ProvideAnomalyFeedback`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ProvideAnomalyFeedbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ProvideAnomalyFeedbackRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCostExplorerServiceOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCostExplorerServiceOperationsApi` | `xAmzTargetAwsCostExplorerServiceOperationsApiSchema` | `src/models/xamz-target-aws-cost-explorer-service-operations-api.ts` |

### putSupplementalTaxRegistration

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putSupplementalTaxRegistration(request?: Operations.PutSupplementalTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise<PutSupplementalTaxRegistrationResponse, Operations.PutSupplementalTaxRegistrationError>`
- **Wire**: `POST /PutSupplementalTaxRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutSupplementalTaxRegistrationResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.PutSupplementalTaxRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxConflictException"` [409] `TaxConflictException` · `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutSupplementalTaxRegistrationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PutSupplementalTaxRegistrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PutSupplementalTaxRegistrationRequest` | `putSupplementalTaxRegistrationRequestSchema` | `src/models/put-supplemental-tax-registration-request.ts` |
| `PutSupplementalTaxRegistrationResponse` | `putSupplementalTaxRegistrationResponseSchema` | `src/models/put-supplemental-tax-registration-response.ts` |
| `TaxConflictException` | `taxConflictExceptionSchema` | `src/models/tax-conflict-exception.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### putTaxExemption

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putTaxExemption(request?: Operations.PutTaxExemptionRequestParams, options?: RequestOptions): ApiPromise<PutTaxExemptionResponse, Operations.PutTaxExemptionError>`
- **Wire**: `POST /PutTaxExemption`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutTaxExemptionResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.PutTaxExemptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [401] `AccessDeniedException` · `"attachmentUploadException"` [400] `AttachmentUploadException` · `"caseCreationLimitExceededException"` [413] `CaseCreationLimitExceededException` · `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutTaxExemptionRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PutTaxExemptionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PutTaxExemptionRequest` | `putTaxExemptionRequestSchema` | `src/models/put-tax-exemption-request.ts` |
| `PutTaxExemptionResponse` | `putTaxExemptionResponseSchema` | `src/models/put-tax-exemption-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `AttachmentUploadException` | `attachmentUploadExceptionSchema` | `src/models/attachment-upload-exception.ts` |
| `CaseCreationLimitExceededException` | `caseCreationLimitExceededExceptionSchema` | `src/models/case-creation-limit-exceeded-exception.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |

### putTaxInheritance

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putTaxInheritance(request?: Operations.PutTaxInheritanceRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.PutTaxInheritanceError>`
- **Wire**: `POST /PutTaxInheritance`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.PutTaxInheritanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxConflictException"` [409] `TaxConflictException` · `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxResourceNotFoundException"` [404] `TaxResourceNotFoundException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutTaxInheritanceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetTaxInheritanceResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetTaxInheritanceResponse` | `getTaxInheritanceResponseSchema` | `src/models/get-tax-inheritance-response.ts` |
| `TaxConflictException` | `taxConflictExceptionSchema` | `src/models/tax-conflict-exception.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxResourceNotFoundException` | `taxResourceNotFoundExceptionSchema` | `src/models/tax-resource-not-found-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### putTaxRegistration

- **Server**: `serverTaxRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putTaxRegistration(request?: Operations.PutTaxRegistrationRequestParams, options?: RequestOptions): ApiPromise<PutTaxRegistrationResponse, Operations.PutTaxRegistrationError>`
- **Wire**: `POST /PutTaxRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutTaxRegistrationResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.PutTaxRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"taxConflictException"` [409] `TaxConflictException` · `"taxInternalServerException"` [500] `TaxInternalServerException` · `"taxValidationException"` [400] `TaxValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutTaxRegistrationRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `PutTaxRegistrationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PutTaxRegistrationRequest` | `putTaxRegistrationRequestSchema` | `src/models/put-tax-registration-request.ts` |
| `PutTaxRegistrationResponse` | `putTaxRegistrationResponseSchema` | `src/models/put-tax-registration-response.ts` |
| `TaxConflictException` | `taxConflictExceptionSchema` | `src/models/tax-conflict-exception.ts` |
| `TaxInternalServerException` | `taxInternalServerExceptionSchema` | `src/models/tax-internal-server-exception.ts` |
| `TaxValidationException` | `taxValidationExceptionSchema` | `src/models/tax-validation-exception.ts` |

### redeemCredits

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `redeemCredits(request: Operations.RedeemCreditsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RedeemCreditsError>`
- **Wire**: `POST /#RedeemCredits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.RedeemCreditsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RedeemCreditsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRedeemCredits` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRedeemCredits` | `xAmzTargetRedeemCreditsSchema` | `src/models/xamz-target-redeem-credits.ts` |

### returnSavingsPlan

- **Server**: `serverSavingsplansRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `returnSavingsPlan(request?: Operations.ReturnSavingsPlanRequestParams, options?: RequestOptions): ApiPromise<ReturnSavingsPlanResponse, Operations.ReturnSavingsPlanError>`
- **Wire**: `POST /ReturnSavingsPlan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReturnSavingsPlanResponse`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.ReturnSavingsPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"savingsplansResourceNotFoundException"` [404] `SavingsplansResourceNotFoundException` · `"savingsplansServiceQuotaExceededException"` [402] `SavingsplansServiceQuotaExceededException` · `"savingsplansValidationException"` [400] `SavingsplansValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ReturnSavingsPlanRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ReturnSavingsPlanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReturnSavingsPlanRequest` | `returnSavingsPlanRequestSchema` | `src/models/return-savings-plan-request.ts` |
| `ReturnSavingsPlanResponse` | `returnSavingsPlanResponseSchema` | `src/models/return-savings-plan-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `SavingsplansResourceNotFoundException` | `savingsplansResourceNotFoundExceptionSchema` | `src/models/savingsplans-resource-not-found-exception.ts` |
| `SavingsplansServiceQuotaExceededException` | `savingsplansServiceQuotaExceededExceptionSchema` | `src/models/savingsplans-service-quota-exceeded-exception.ts` |
| `SavingsplansValidationException` | `savingsplansValidationExceptionSchema` | `src/models/savingsplans-validation-exception.ts` |

### sendProcurementPortalValidation

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `sendProcurementPortalValidation(request: Operations.SendProcurementPortalValidationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SendProcurementPortalValidationError>`
- **Wire**: `POST /#SendProcurementPortalValidation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.SendProcurementPortalValidationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendProcurementPortalValidationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSendProcurementPortalValidation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSendProcurementPortalValidation` | `xAmzTargetSendProcurementPortalValidationSchema` | `src/models/xamz-target-send-procurement-portal-validation.ts` |

### startCommitmentPurchaseAnalysis

- **Signature**: `startCommitmentPurchaseAnalysis(request: Operations.StartCommitmentPurchaseAnalysisRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartCommitmentPurchaseAnalysisError>`
- **Wire**: `POST /#StartCommitmentPurchaseAnalysis`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.StartCommitmentPurchaseAnalysisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartCommitmentPurchaseAnalysisRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartCommitmentPurchaseAnalysis` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartCommitmentPurchaseAnalysis` | `xAmzTargetStartCommitmentPurchaseAnalysisSchema` | `src/models/xamz-target-start-commitment-purchase-analysis.ts` |

### startCostAllocationTagBackfill

- **Signature**: `startCostAllocationTagBackfill(request: Operations.StartCostAllocationTagBackfillRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.StartCostAllocationTagBackfillError>`
- **Wire**: `POST /#StartCostAllocationTagBackfill`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.StartCostAllocationTagBackfillError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartCostAllocationTagBackfillRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartCostAllocationTagBackfill` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartCostAllocationTagBackfill` | `xAmzTargetStartCostAllocationTagBackfillSchema` | `src/models/xamz-target-start-cost-allocation-tag-backfill.ts` |

### startSavingsPlansPurchaseRecommendationGeneration

- **Signature**: `startSavingsPlansPurchaseRecommendationGeneration(request: Operations.StartSavingsPlansPurchaseRecommendationGenerationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.StartSavingsPlansPurchaseRecommendationGenerationError>`
- **Wire**: `POST /#StartSavingsPlansPurchaseRecommendationGeneration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.StartSavingsPlansPurchaseRecommendationGenerationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error402"` [402] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartSavingsPlansPurchaseRecommendationGenerationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration` | `xAmzTargetStartSavingsPlansPurchaseRecommendationGenerationSchema` | `src/models/xamz-target-start-savings-plans-purchase-recommendation-generation.ts` |

### tagResource

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.TagResourceError>`
- **Wire**: `POST /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (2):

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

### tagResourceAwsCostExplorerServiceOperationsApi

- **Signature**: `tagResourceAwsCostExplorerServiceOperationsApi(request: Operations.TagResourceAwsCostExplorerServiceOperationsApiRequest, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceAwsCostExplorerServiceOperationsApiError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.TagResourceAwsCostExplorerServiceOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceAwsCostExplorerServiceOperationsApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### tagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfu

- **Server**: `serverSavingsplansRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `tagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfu(request?: Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError>`
- **Wire**: `POST /TagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"savingsplansResourceNotFoundException"` [404] `SavingsplansResourceNotFoundException` · `"savingsplansServiceQuotaExceededException"` [402] `SavingsplansServiceQuotaExceededException` · `"savingsplansValidationException"` [400] `SavingsplansValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TagResourceRequestTagResource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TagResourceRequestTagResource` | `tagResourceRequestTagResourceSchema` | `src/models/tag-resource-request-tag-resource.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `SavingsplansResourceNotFoundException` | `savingsplansResourceNotFoundExceptionSchema` | `src/models/savingsplans-resource-not-found-exception.ts` |
| `SavingsplansServiceQuotaExceededException` | `savingsplansServiceQuotaExceededExceptionSchema` | `src/models/savingsplans-service-quota-exceeded-exception.ts` |
| `SavingsplansValidationException` | `savingsplansValidationExceptionSchema` | `src/models/savingsplans-validation-exception.ts` |

### untagResource

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UntagResourceError>`
- **Wire**: `DELETE /tags/{ResourceArn}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (2):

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

### untagResourceAwsCostExplorerServiceOperationsApi

- **Signature**: `untagResourceAwsCostExplorerServiceOperationsApi(request: Operations.UntagResourceAwsCostExplorerServiceOperationsApiRequest, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceAwsCostExplorerServiceOperationsApiError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UntagResourceAwsCostExplorerServiceOperationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceAwsCostExplorerServiceOperationsApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### untagResourceAwsCostExplorerServiceOperationsApiVariantEinmkl

- **Server**: `serverSavingsplansRegionAmazonawsCom` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `untagResourceAwsCostExplorerServiceOperationsApiVariantEinmkl(request?: Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError>`
- **Wire**: `POST /UntagResource`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"savingsplansResourceNotFoundException"` [404] `SavingsplansResourceNotFoundException` · `"savingsplansValidationException"` [400] `SavingsplansValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UntagResourceRequestUntagResource` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UntagResourceRequestUntagResource` | `untagResourceRequestUntagResourceSchema` | `src/models/untag-resource-request-untag-resource.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `SavingsplansResourceNotFoundException` | `savingsplansResourceNotFoundExceptionSchema` | `src/models/savingsplans-resource-not-found-exception.ts` |
| `SavingsplansValidationException` | `savingsplansValidationExceptionSchema` | `src/models/savingsplans-validation-exception.ts` |

### updateBillingGroup

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateBillingGroup(request?: Operations.UpdateBillingGroupRequestParams, options?: RequestOptions): ApiPromise<UpdateBillingGroupOutput, Operations.UpdateBillingGroupError>`
- **Wire**: `POST /update-billing-group`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBillingGroupOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdateBillingGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateBillingGroupRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateBillingGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateBillingGroupRequest` | `updateBillingGroupRequestSchema` | `src/models/update-billing-group-request.ts` |
| `UpdateBillingGroupOutput` | `updateBillingGroupOutputSchema` | `src/models/update-billing-group-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### updateBillingPreferences

- **Server**: `defaultAwsCostExplorerServiceBillingViewApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateBillingPreferences(request: Operations.UpdateBillingPreferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateBillingPreferencesError>`
- **Wire**: `POST /#UpdateBillingPreferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdateBillingPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateBillingPreferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateBillingPreferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateBillingPreferences` | `xAmzTargetUpdateBillingPreferencesSchema` | `src/models/xamz-target-update-billing-preferences.ts` |

### updateBillingTransferPreference

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateBillingTransferPreference(request?: Operations.UpdateBillingTransferPreferenceRequestParams, options?: RequestOptions): ApiPromise<UpdateBillingTransferPreferenceOutput, Operations.UpdateBillingTransferPreferenceError>`
- **Wire**: `PUT /update-billing-transfer-preference`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBillingTransferPreferenceOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdateBillingTransferPreferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateBillingTransferPreferenceRequestParams` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmznClientToken` | `header` | `X-Amzn-Client-Token` | `string` | no |
| `body` | `body` | — | `UpdateBillingTransferPreferenceRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateBillingTransferPreferenceRequest` | `updateBillingTransferPreferenceRequestSchema` | `src/models/update-billing-transfer-preference-request.ts` |
| `UpdateBillingTransferPreferenceOutput` | `updateBillingTransferPreferenceOutputSchema` | `src/models/update-billing-transfer-preference-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### updateCostAllocationTagsStatus

- **Signature**: `updateCostAllocationTagsStatus(request: Operations.UpdateCostAllocationTagsStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateCostAllocationTagsStatusApiError>`
- **Wire**: `POST /#UpdateCostAllocationTagsStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdateCostAllocationTagsStatusApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCostAllocationTagsStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCostAllocationTagsStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCostAllocationTagsStatus` | `xAmzTargetUpdateCostAllocationTagsStatusSchema` | `src/models/xamz-target-update-cost-allocation-tags-status.ts` |

### updateCustomLineItem

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCustomLineItem(request?: Operations.UpdateCustomLineItemRequestParams, options?: RequestOptions): ApiPromise<UpdateCustomLineItemOutput, Operations.UpdateCustomLineItemError>`
- **Wire**: `POST /update-custom-line-item`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCustomLineItemOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdateCustomLineItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCustomLineItemRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateCustomLineItemRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateCustomLineItemRequest` | `updateCustomLineItemRequestSchema` | `src/models/update-custom-line-item-request.ts` |
| `UpdateCustomLineItemOutput` | `updateCustomLineItemOutputSchema` | `src/models/update-custom-line-item-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### updateEnrollmentStatus

- **Server**: `septenary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateEnrollmentStatus(request: Operations.UpdateEnrollmentStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateEnrollmentStatusError>`
- **Wire**: `POST /#UpdateEnrollmentStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdateEnrollmentStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateEnrollmentStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateEnrollmentStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateEnrollmentStatus` | `xAmzTargetUpdateEnrollmentStatusSchema` | `src/models/xamz-target-update-enrollment-status.ts` |

### updatePreferences

- **Server**: `septenary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePreferences(request: Operations.UpdatePreferencesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdatePreferencesError>`
- **Wire**: `POST /#UpdatePreferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdatePreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePreferencesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdatePreferences` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdatePreferences` | `xAmzTargetUpdatePreferencesSchema` | `src/models/xamz-target-update-preferences.ts` |

### updatePricingPlan

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePricingPlan(request?: Operations.UpdatePricingPlanRequestParams, options?: RequestOptions): ApiPromise<UpdatePricingPlanOutput, Operations.UpdatePricingPlanError>`
- **Wire**: `PUT /update-pricing-plan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePricingPlanOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdatePricingPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePricingPlanRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdatePricingPlanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdatePricingPlanRequest` | `updatePricingPlanRequestSchema` | `src/models/update-pricing-plan-request.ts` |
| `UpdatePricingPlanOutput` | `updatePricingPlanOutputSchema` | `src/models/update-pricing-plan-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### updatePricingRule

- **Server**: `defaultAwsCostExplorerServiceOperationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updatePricingRule(request?: Operations.UpdatePricingRuleRequestParams, options?: RequestOptions): ApiPromise<UpdatePricingRuleOutput, Operations.UpdatePricingRuleError>`
- **Wire**: `PUT /update-pricing-rule`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePricingRuleOutput`
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdatePricingRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"billingconductorAccessDeniedException"` [403] `BillingconductorAccessDeniedException` · `"billingconductorConflictException"` [409] `BillingconductorConflictException` · `"billingconductorInternalServerException"` [500] `BillingconductorInternalServerException` · `"billingconductorResourceNotFoundException"` [404] `BillingconductorResourceNotFoundException` · `"billingconductorThrottlingException"` [429] `BillingconductorThrottlingException` · `"billingconductorValidationException"` [400] `BillingconductorValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdatePricingRuleRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdatePricingRuleRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdatePricingRuleRequest` | `updatePricingRuleRequestSchema` | `src/models/update-pricing-rule-request.ts` |
| `UpdatePricingRuleOutput` | `updatePricingRuleOutputSchema` | `src/models/update-pricing-rule-output.ts` |
| `BillingconductorAccessDeniedException` | `billingconductorAccessDeniedExceptionSchema` | `src/models/billingconductor-access-denied-exception.ts` |
| `BillingconductorConflictException` | `billingconductorConflictExceptionSchema` | `src/models/billingconductor-conflict-exception.ts` |
| `BillingconductorInternalServerException` | `billingconductorInternalServerExceptionSchema` | `src/models/billingconductor-internal-server-exception.ts` |
| `BillingconductorResourceNotFoundException` | `billingconductorResourceNotFoundExceptionSchema` | `src/models/billingconductor-resource-not-found-exception.ts` |
| `BillingconductorThrottlingException` | `billingconductorThrottlingExceptionSchema` | `src/models/billingconductor-throttling-exception.ts` |
| `BillingconductorValidationException` | `billingconductorValidationExceptionSchema` | `src/models/billingconductor-validation-exception.ts` |

### updateProcurementPortalPreferenceStatus

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateProcurementPortalPreferenceStatus(request: Operations.UpdateProcurementPortalPreferenceStatusRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateProcurementPortalPreferenceStatusError>`
- **Wire**: `POST /#UpdateProcurementPortalPreferenceStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpdateProcurementPortalPreferenceStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateProcurementPortalPreferenceStatusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateProcurementPortalPreferenceStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateProcurementPortalPreferenceStatus` | `xAmzTargetUpdateProcurementPortalPreferenceStatusSchema` | `src/models/xamz-target-update-procurement-portal-preference-status.ts` |

### upgradeAccountPlan

- **Server**: `quaternary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `upgradeAccountPlan(request: Operations.UpgradeAccountPlanRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpgradeAccountPlanError>`
- **Wire**: `POST /#UpgradeAccountPlan`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.UpgradeAccountPlanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpgradeAccountPlanRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpgradeAccountPlan` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpgradeAccountPlan` | `xAmzTargetUpgradeAccountPlanSchema` | `src/models/xamz-target-upgrade-account-plan.ts` |

### verifyProcurementPortalValidation

- **Server**: `defaultAwsCostExplorerServiceInvoiceUnitApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `verifyProcurementPortalValidation(request: Operations.VerifyProcurementPortalValidationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.VerifyProcurementPortalValidationError>`
- **Wire**: `POST /#VerifyProcurementPortalValidation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonBillingAndCostManagementError` with `kind: "api"`, an instance of `Operations.VerifyProcurementPortalValidationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.VerifyProcurementPortalValidationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerifyProcurementPortalValidation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerifyProcurementPortalValidation` | `xAmzTargetVerifyProcurementPortalValidationSchema` | `src/models/xamz-target-verify-procurement-portal-validation.ts` |

