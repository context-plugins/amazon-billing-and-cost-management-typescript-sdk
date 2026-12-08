import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  associateAccountsOutputSchema,
  type AssociateAccountsOutput,
} from "../models/associate-accounts-output.js";
import {
  associateAccountsRequestSchema,
  type AssociateAccountsRequest,
} from "../models/associate-accounts-request.js";
import {
  associatePricingRulesOutputSchema,
  type AssociatePricingRulesOutput,
} from "../models/associate-pricing-rules-output.js";
import {
  associatePricingRulesRequestSchema,
  type AssociatePricingRulesRequest,
} from "../models/associate-pricing-rules-request.js";
import {
  attachmentUploadExceptionSchema,
  type AttachmentUploadException,
} from "../models/attachment-upload-exception.js";
import {
  batchAssociateResourcesToCustomLineItemOutputSchema,
  type BatchAssociateResourcesToCustomLineItemOutput,
} from "../models/batch-associate-resources-to-custom-line-item-output.js";
import {
  batchAssociateResourcesToCustomLineItemRequestSchema,
  type BatchAssociateResourcesToCustomLineItemRequest,
} from "../models/batch-associate-resources-to-custom-line-item-request.js";
import {
  batchDeleteTaxRegistrationRequestSchema,
  type BatchDeleteTaxRegistrationRequest,
} from "../models/batch-delete-tax-registration-request.js";
import {
  batchDeleteTaxRegistrationResponseSchema,
  type BatchDeleteTaxRegistrationResponse,
} from "../models/batch-delete-tax-registration-response.js";
import {
  batchDisassociateResourcesFromCustomLineItemOutputSchema,
  type BatchDisassociateResourcesFromCustomLineItemOutput,
} from "../models/batch-disassociate-resources-from-custom-line-item-output.js";
import {
  batchDisassociateResourcesFromCustomLineItemRequestSchema,
  type BatchDisassociateResourcesFromCustomLineItemRequest,
} from "../models/batch-disassociate-resources-from-custom-line-item-request.js";
import {
  batchGetTaxExemptionsRequestSchema,
  type BatchGetTaxExemptionsRequest,
} from "../models/batch-get-tax-exemptions-request.js";
import {
  batchGetTaxExemptionsResponseSchema,
  type BatchGetTaxExemptionsResponse,
} from "../models/batch-get-tax-exemptions-response.js";
import {
  batchPutTaxRegistrationRequestSchema,
  type BatchPutTaxRegistrationRequest,
} from "../models/batch-put-tax-registration-request.js";
import {
  batchPutTaxRegistrationResponseSchema,
  type BatchPutTaxRegistrationResponse,
} from "../models/batch-put-tax-registration-response.js";
import {
  billingconductorAccessDeniedExceptionSchema,
  type BillingconductorAccessDeniedException,
} from "../models/billingconductor-access-denied-exception.js";
import {
  billingconductorConflictExceptionSchema,
  type BillingconductorConflictException,
} from "../models/billingconductor-conflict-exception.js";
import {
  billingconductorInternalServerExceptionSchema,
  type BillingconductorInternalServerException,
} from "../models/billingconductor-internal-server-exception.js";
import {
  billingconductorResourceNotFoundExceptionSchema,
  type BillingconductorResourceNotFoundException,
} from "../models/billingconductor-resource-not-found-exception.js";
import {
  billingconductorThrottlingExceptionSchema,
  type BillingconductorThrottlingException,
} from "../models/billingconductor-throttling-exception.js";
import {
  billingconductorValidationExceptionSchema,
  type BillingconductorValidationException,
} from "../models/billingconductor-validation-exception.js";
import {
  caseCreationLimitExceededExceptionSchema,
  type CaseCreationLimitExceededException,
} from "../models/case-creation-limit-exceeded-exception.js";
import {
  createBillingGroupOutputSchema,
  type CreateBillingGroupOutput,
} from "../models/create-billing-group-output.js";
import {
  createBillingGroupRequestSchema,
  type CreateBillingGroupRequest,
} from "../models/create-billing-group-request.js";
import {
  createCustomLineItemOutputSchema,
  type CreateCustomLineItemOutput,
} from "../models/create-custom-line-item-output.js";
import {
  createCustomLineItemRequestSchema,
  type CreateCustomLineItemRequest,
} from "../models/create-custom-line-item-request.js";
import {
  createPricingPlanOutputSchema,
  type CreatePricingPlanOutput,
} from "../models/create-pricing-plan-output.js";
import {
  createPricingPlanRequestSchema,
  type CreatePricingPlanRequest,
} from "../models/create-pricing-plan-request.js";
import {
  createPricingRuleOutputSchema,
  type CreatePricingRuleOutput,
} from "../models/create-pricing-rule-output.js";
import {
  createPricingRuleRequestSchema,
  type CreatePricingRuleRequest,
} from "../models/create-pricing-rule-request.js";
import {
  createSavingsPlanRequestSchema,
  type CreateSavingsPlanRequest,
} from "../models/create-savings-plan-request.js";
import {
  createSavingsPlanResponseSchema,
  type CreateSavingsPlanResponse,
} from "../models/create-savings-plan-response.js";
import {
  deleteBillingGroupOutputSchema,
  type DeleteBillingGroupOutput,
} from "../models/delete-billing-group-output.js";
import {
  deleteBillingGroupRequestSchema,
  type DeleteBillingGroupRequest,
} from "../models/delete-billing-group-request.js";
import {
  deleteCustomLineItemOutputSchema,
  type DeleteCustomLineItemOutput,
} from "../models/delete-custom-line-item-output.js";
import {
  deleteCustomLineItemRequestSchema,
  type DeleteCustomLineItemRequest,
} from "../models/delete-custom-line-item-request.js";
import {
  deletePricingPlanOutputSchema,
  type DeletePricingPlanOutput,
} from "../models/delete-pricing-plan-output.js";
import {
  deletePricingPlanRequestSchema,
  type DeletePricingPlanRequest,
} from "../models/delete-pricing-plan-request.js";
import {
  deletePricingRuleOutputSchema,
  type DeletePricingRuleOutput,
} from "../models/delete-pricing-rule-output.js";
import {
  deletePricingRuleRequestSchema,
  type DeletePricingRuleRequest,
} from "../models/delete-pricing-rule-request.js";
import {
  deleteQueuedSavingsPlanRequestSchema,
  type DeleteQueuedSavingsPlanRequest,
} from "../models/delete-queued-savings-plan-request.js";
import {
  deleteSupplementalTaxRegistrationRequestSchema,
  type DeleteSupplementalTaxRegistrationRequest,
} from "../models/delete-supplemental-tax-registration-request.js";
import {
  deleteTaxRegistrationRequestSchema,
  type DeleteTaxRegistrationRequest,
} from "../models/delete-tax-registration-request.js";
import {
  describeSavingsPlanRatesRequestSchema,
  type DescribeSavingsPlanRatesRequest,
} from "../models/describe-savings-plan-rates-request.js";
import {
  describeSavingsPlanRatesResponseSchema,
  type DescribeSavingsPlanRatesResponse,
} from "../models/describe-savings-plan-rates-response.js";
import {
  describeSavingsPlansOfferingRatesRequestSchema,
  type DescribeSavingsPlansOfferingRatesRequest,
} from "../models/describe-savings-plans-offering-rates-request.js";
import {
  describeSavingsPlansOfferingRatesResponseSchema,
  type DescribeSavingsPlansOfferingRatesResponse,
} from "../models/describe-savings-plans-offering-rates-response.js";
import {
  describeSavingsPlansOfferingsRequestSchema,
  type DescribeSavingsPlansOfferingsRequest,
} from "../models/describe-savings-plans-offerings-request.js";
import {
  describeSavingsPlansOfferingsResponseSchema,
  type DescribeSavingsPlansOfferingsResponse,
} from "../models/describe-savings-plans-offerings-response.js";
import {
  describeSavingsPlansRequestSchema,
  type DescribeSavingsPlansRequest,
} from "../models/describe-savings-plans-request.js";
import {
  describeSavingsPlansResponseSchema,
  type DescribeSavingsPlansResponse,
} from "../models/describe-savings-plans-response.js";
import {
  disassociateAccountsOutputSchema,
  type DisassociateAccountsOutput,
} from "../models/disassociate-accounts-output.js";
import {
  disassociateAccountsRequestSchema,
  type DisassociateAccountsRequest,
} from "../models/disassociate-accounts-request.js";
import {
  disassociatePricingRulesOutputSchema,
  type DisassociatePricingRulesOutput,
} from "../models/disassociate-pricing-rules-output.js";
import {
  disassociatePricingRulesRequestSchema,
  type DisassociatePricingRulesRequest,
} from "../models/disassociate-pricing-rules-request.js";
import {
  getBillingGroupCostReportOutputSchema,
  type GetBillingGroupCostReportOutput,
} from "../models/get-billing-group-cost-report-output.js";
import {
  getBillingGroupCostReportRequestSchema,
  type GetBillingGroupCostReportRequest,
} from "../models/get-billing-group-cost-report-request.js";
import {
  getBillingTransferPreferenceOutputSchema,
  type GetBillingTransferPreferenceOutput,
} from "../models/get-billing-transfer-preference-output.js";
import {
  getBillingTransferPreferenceRequestSchema,
  type GetBillingTransferPreferenceRequest,
} from "../models/get-billing-transfer-preference-request.js";
import {
  getTaxExemptionTypesResponseSchema,
  type GetTaxExemptionTypesResponse,
} from "../models/get-tax-exemption-types-response.js";
import {
  getTaxInheritanceResponseSchema,
  type GetTaxInheritanceResponse,
} from "../models/get-tax-inheritance-response.js";
import {
  getTaxRegistrationDocumentRequestSchema,
  type GetTaxRegistrationDocumentRequest,
} from "../models/get-tax-registration-document-request.js";
import {
  getTaxRegistrationDocumentResponseSchema,
  type GetTaxRegistrationDocumentResponse,
} from "../models/get-tax-registration-document-response.js";
import {
  getTaxRegistrationRequestSchema,
  type GetTaxRegistrationRequest,
} from "../models/get-tax-registration-request.js";
import {
  getTaxRegistrationResponseSchema,
  type GetTaxRegistrationResponse,
} from "../models/get-tax-registration-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAccountAssociationsOutputSchema,
  type ListAccountAssociationsOutput,
} from "../models/list-account-associations-output.js";
import {
  listAccountAssociationsRequestSchema,
  type ListAccountAssociationsRequest,
} from "../models/list-account-associations-request.js";
import {
  listBillingGroupCostReportsOutputSchema,
  type ListBillingGroupCostReportsOutput,
} from "../models/list-billing-group-cost-reports-output.js";
import {
  listBillingGroupCostReportsRequestSchema,
  type ListBillingGroupCostReportsRequest,
} from "../models/list-billing-group-cost-reports-request.js";
import {
  listBillingGroupsOutputSchema,
  type ListBillingGroupsOutput,
} from "../models/list-billing-groups-output.js";
import {
  listBillingGroupsRequestSchema,
  type ListBillingGroupsRequest,
} from "../models/list-billing-groups-request.js";
import {
  listCustomLineItemVersionsOutputSchema,
  type ListCustomLineItemVersionsOutput,
} from "../models/list-custom-line-item-versions-output.js";
import {
  listCustomLineItemVersionsRequestSchema,
  type ListCustomLineItemVersionsRequest,
} from "../models/list-custom-line-item-versions-request.js";
import {
  listCustomLineItemsOutputSchema,
  type ListCustomLineItemsOutput,
} from "../models/list-custom-line-items-output.js";
import {
  listCustomLineItemsRequestSchema,
  type ListCustomLineItemsRequest,
} from "../models/list-custom-line-items-request.js";
import {
  listPricingPlansAssociatedWithPricingRuleOutputSchema,
  type ListPricingPlansAssociatedWithPricingRuleOutput,
} from "../models/list-pricing-plans-associated-with-pricing-rule-output.js";
import {
  listPricingPlansAssociatedWithPricingRuleRequestSchema,
  type ListPricingPlansAssociatedWithPricingRuleRequest,
} from "../models/list-pricing-plans-associated-with-pricing-rule-request.js";
import {
  listPricingPlansOutputSchema,
  type ListPricingPlansOutput,
} from "../models/list-pricing-plans-output.js";
import {
  listPricingPlansRequestSchema,
  type ListPricingPlansRequest,
} from "../models/list-pricing-plans-request.js";
import {
  listPricingRulesAssociatedToPricingPlanOutputSchema,
  type ListPricingRulesAssociatedToPricingPlanOutput,
} from "../models/list-pricing-rules-associated-to-pricing-plan-output.js";
import {
  listPricingRulesAssociatedToPricingPlanRequestSchema,
  type ListPricingRulesAssociatedToPricingPlanRequest,
} from "../models/list-pricing-rules-associated-to-pricing-plan-request.js";
import {
  listPricingRulesOutputSchema,
  type ListPricingRulesOutput,
} from "../models/list-pricing-rules-output.js";
import {
  listPricingRulesRequestSchema,
  type ListPricingRulesRequest,
} from "../models/list-pricing-rules-request.js";
import {
  listResourcesAssociatedToCustomLineItemOutputSchema,
  type ListResourcesAssociatedToCustomLineItemOutput,
} from "../models/list-resources-associated-to-custom-line-item-output.js";
import {
  listResourcesAssociatedToCustomLineItemRequestSchema,
  type ListResourcesAssociatedToCustomLineItemRequest,
} from "../models/list-resources-associated-to-custom-line-item-request.js";
import {
  listSupplementalTaxRegistrationsRequestSchema,
  type ListSupplementalTaxRegistrationsRequest,
} from "../models/list-supplemental-tax-registrations-request.js";
import {
  listSupplementalTaxRegistrationsResponseSchema,
  type ListSupplementalTaxRegistrationsResponse,
} from "../models/list-supplemental-tax-registrations-response.js";
import {
  listTaxExemptionsRequestSchema,
  type ListTaxExemptionsRequest,
} from "../models/list-tax-exemptions-request.js";
import {
  listTaxExemptionsResponseSchema,
  type ListTaxExemptionsResponse,
} from "../models/list-tax-exemptions-response.js";
import {
  listTaxRegistrationsRequestSchema,
  type ListTaxRegistrationsRequest,
} from "../models/list-tax-registrations-request.js";
import {
  listTaxRegistrationsResponseSchema,
  type ListTaxRegistrationsResponse,
} from "../models/list-tax-registrations-response.js";
import {
  putSupplementalTaxRegistrationRequestSchema,
  type PutSupplementalTaxRegistrationRequest,
} from "../models/put-supplemental-tax-registration-request.js";
import {
  putSupplementalTaxRegistrationResponseSchema,
  type PutSupplementalTaxRegistrationResponse,
} from "../models/put-supplemental-tax-registration-response.js";
import {
  putTaxExemptionRequestSchema,
  type PutTaxExemptionRequest,
} from "../models/put-tax-exemption-request.js";
import {
  putTaxExemptionResponseSchema,
  type PutTaxExemptionResponse,
} from "../models/put-tax-exemption-response.js";
import {
  putTaxRegistrationRequestSchema,
  type PutTaxRegistrationRequest,
} from "../models/put-tax-registration-request.js";
import {
  putTaxRegistrationResponseSchema,
  type PutTaxRegistrationResponse,
} from "../models/put-tax-registration-response.js";
import {
  returnSavingsPlanRequestSchema,
  type ReturnSavingsPlanRequest,
} from "../models/return-savings-plan-request.js";
import {
  returnSavingsPlanResponseSchema,
  type ReturnSavingsPlanResponse,
} from "../models/return-savings-plan-response.js";
import {
  savingsplansResourceNotFoundExceptionSchema,
  type SavingsplansResourceNotFoundException,
} from "../models/savingsplans-resource-not-found-exception.js";
import {
  savingsplansServiceQuotaExceededExceptionSchema,
  type SavingsplansServiceQuotaExceededException,
} from "../models/savingsplans-service-quota-exceeded-exception.js";
import {
  savingsplansValidationExceptionSchema,
  type SavingsplansValidationException,
} from "../models/savingsplans-validation-exception.js";
import {
  serviceLimitExceededExceptionSchema,
  type ServiceLimitExceededException,
} from "../models/service-limit-exceeded-exception.js";
import {
  tagResourceRequestTagResourceSchema,
  type TagResourceRequestTagResource,
} from "../models/tag-resource-request-tag-resource.js";
import { tagsRequestSchema, type TagsRequest } from "../models/tags-request.js";
import { taxConflictExceptionSchema, type TaxConflictException } from "../models/tax-conflict-exception.js";
import {
  taxInternalServerExceptionSchema,
  type TaxInternalServerException,
} from "../models/tax-internal-server-exception.js";
import {
  taxResourceNotFoundExceptionSchema,
  type TaxResourceNotFoundException,
} from "../models/tax-resource-not-found-exception.js";
import {
  taxValidationExceptionSchema,
  type TaxValidationException,
} from "../models/tax-validation-exception.js";
import {
  untagResourceRequestUntagResourceSchema,
  type UntagResourceRequestUntagResource,
} from "../models/untag-resource-request-untag-resource.js";
import {
  updateBillingGroupOutputSchema,
  type UpdateBillingGroupOutput,
} from "../models/update-billing-group-output.js";
import {
  updateBillingGroupRequestSchema,
  type UpdateBillingGroupRequest,
} from "../models/update-billing-group-request.js";
import {
  updateBillingTransferPreferenceOutputSchema,
  type UpdateBillingTransferPreferenceOutput,
} from "../models/update-billing-transfer-preference-output.js";
import {
  updateBillingTransferPreferenceRequestSchema,
  type UpdateBillingTransferPreferenceRequest,
} from "../models/update-billing-transfer-preference-request.js";
import {
  updateCustomLineItemOutputSchema,
  type UpdateCustomLineItemOutput,
} from "../models/update-custom-line-item-output.js";
import {
  updateCustomLineItemRequestSchema,
  type UpdateCustomLineItemRequest,
} from "../models/update-custom-line-item-request.js";
import {
  updatePricingPlanOutputSchema,
  type UpdatePricingPlanOutput,
} from "../models/update-pricing-plan-output.js";
import {
  updatePricingPlanRequestSchema,
  type UpdatePricingPlanRequest,
} from "../models/update-pricing-plan-request.js";
import {
  updatePricingRuleOutputSchema,
  type UpdatePricingRuleOutput,
} from "../models/update-pricing-rule-output.js";
import {
  updatePricingRuleRequestSchema,
  type UpdatePricingRuleRequest,
} from "../models/update-pricing-rule-request.js";
import {
  xAmzTargetAwsCostExplorerServiceOperationsApiSchema,
  type XAmzTargetAwsCostExplorerServiceOperationsApi,
} from "../models/xamz-target-aws-cost-explorer-service-operations-api.js";
import {
  xAmzTargetBatchGetInvoiceProfileSchema,
  type XAmzTargetBatchGetInvoiceProfile,
} from "../models/xamz-target-batch-get-invoice-profile.js";
import {
  xAmzTargetDescribeBudgetActionHistoriesSchema,
  type XAmzTargetDescribeBudgetActionHistories,
} from "../models/xamz-target-describe-budget-action-histories.js";
import {
  xAmzTargetDescribeBudgetNotificationsForAccountSchema,
  type XAmzTargetDescribeBudgetNotificationsForAccount,
} from "../models/xamz-target-describe-budget-notifications-for-account.js";
import {
  xAmzTargetDescribeBudgetPerformanceHistorySchema,
  type XAmzTargetDescribeBudgetPerformanceHistory,
} from "../models/xamz-target-describe-budget-performance-history.js";
import {
  xAmzTargetDescribeServicesSchema,
  type XAmzTargetDescribeServices,
} from "../models/xamz-target-describe-services.js";
import {
  xAmzTargetGetAccountActivitySchema,
  type XAmzTargetGetAccountActivity,
} from "../models/xamz-target-get-account-activity.js";
import {
  xAmzTargetGetAccountPlanStateSchema,
  type XAmzTargetGetAccountPlanState,
} from "../models/xamz-target-get-account-plan-state.js";
import {
  xAmzTargetGetApproximateUsageRecordsSchema,
  type XAmzTargetGetApproximateUsageRecords,
} from "../models/xamz-target-get-approximate-usage-records.js";
import {
  xAmzTargetGetAttributeValuesSchema,
  type XAmzTargetGetAttributeValues,
} from "../models/xamz-target-get-attribute-values.js";
import {
  xAmzTargetGetBillingPreferencesSchema,
  type XAmzTargetGetBillingPreferences,
} from "../models/xamz-target-get-billing-preferences.js";
import {
  xAmzTargetGetCommitmentPurchaseAnalysisSchema,
  type XAmzTargetGetCommitmentPurchaseAnalysis,
} from "../models/xamz-target-get-commitment-purchase-analysis.js";
import {
  xAmzTargetGetContractInformationSchema,
  type XAmzTargetGetContractInformation,
} from "../models/xamz-target-get-contract-information.js";
import {
  xAmzTargetGetCostAndUsageComparisonsSchema,
  type XAmzTargetGetCostAndUsageComparisons,
} from "../models/xamz-target-get-cost-and-usage-comparisons.js";
import {
  xAmzTargetGetCostComparisonDriversSchema,
  type XAmzTargetGetCostComparisonDrivers,
} from "../models/xamz-target-get-cost-comparison-drivers.js";
import {
  xAmzTargetGetCreditAllocationHistorySchema,
  type XAmzTargetGetCreditAllocationHistory,
} from "../models/xamz-target-get-credit-allocation-history.js";
import { xAmzTargetGetCreditsSchema, type XAmzTargetGetCredits } from "../models/xamz-target-get-credits.js";
import {
  xAmzTargetGetEnterpriseSupportChargeSummarySchema,
  type XAmzTargetGetEnterpriseSupportChargeSummary,
} from "../models/xamz-target-get-enterprise-support-charge-summary.js";
import {
  xAmzTargetGetEnterpriseSupportContractDetailsSchema,
  type XAmzTargetGetEnterpriseSupportContractDetails,
} from "../models/xamz-target-get-enterprise-support-contract-details.js";
import {
  xAmzTargetGetExecutionSchema,
  type XAmzTargetGetExecution,
} from "../models/xamz-target-get-execution.js";
import {
  xAmzTargetGetFreeTierUsageSchema,
  type XAmzTargetGetFreeTierUsage,
} from "../models/xamz-target-get-free-tier-usage.js";
import {
  xAmzTargetGetInvoicePdfSchema,
  type XAmzTargetGetInvoicePdf,
} from "../models/xamz-target-get-invoice-pdf.js";
import {
  xAmzTargetGetPreferencesSchema,
  type XAmzTargetGetPreferences,
} from "../models/xamz-target-get-preferences.js";
import {
  xAmzTargetGetPriceListFileUrlSchema,
  type XAmzTargetGetPriceListFileUrl,
} from "../models/xamz-target-get-price-list-file-url.js";
import {
  xAmzTargetGetProductsSchema,
  type XAmzTargetGetProducts,
} from "../models/xamz-target-get-products.js";
import {
  xAmzTargetGetReservationCoverageSchema,
  type XAmzTargetGetReservationCoverage,
} from "../models/xamz-target-get-reservation-coverage.js";
import {
  xAmzTargetGetReservationUtilizationSchema,
  type XAmzTargetGetReservationUtilization,
} from "../models/xamz-target-get-reservation-utilization.js";
import {
  xAmzTargetGetResourcePolicySchema,
  type XAmzTargetGetResourcePolicy,
} from "../models/xamz-target-get-resource-policy.js";
import {
  xAmzTargetGetSavingsPlanPurchaseRecommendationDetailsSchema,
  type XAmzTargetGetSavingsPlanPurchaseRecommendationDetails,
} from "../models/xamz-target-get-savings-plan-purchase-recommendation-details.js";
import {
  xAmzTargetGetSavingsPlansCoverageSchema,
  type XAmzTargetGetSavingsPlansCoverage,
} from "../models/xamz-target-get-savings-plans-coverage.js";
import {
  xAmzTargetGetSavingsPlansUtilizationDetailsSchema,
  type XAmzTargetGetSavingsPlansUtilizationDetails,
} from "../models/xamz-target-get-savings-plans-utilization-details.js";
import {
  xAmzTargetGetSavingsPlansUtilizationSchema,
  type XAmzTargetGetSavingsPlansUtilization,
} from "../models/xamz-target-get-savings-plans-utilization.js";
import { xAmzTargetGetTableSchema, type XAmzTargetGetTable } from "../models/xamz-target-get-table.js";
import {
  xAmzTargetListAccountActivitiesSchema,
  type XAmzTargetListAccountActivities,
} from "../models/xamz-target-list-account-activities.js";
import {
  xAmzTargetListBillEstimateCommitmentsSchema,
  type XAmzTargetListBillEstimateCommitments,
} from "../models/xamz-target-list-bill-estimate-commitments.js";
import {
  xAmzTargetListBillEstimateInputCommitmentModificationsSchema,
  type XAmzTargetListBillEstimateInputCommitmentModifications,
} from "../models/xamz-target-list-bill-estimate-input-commitment-modifications.js";
import {
  xAmzTargetListBillEstimateInputUsageModificationsSchema,
  type XAmzTargetListBillEstimateInputUsageModifications,
} from "../models/xamz-target-list-bill-estimate-input-usage-modifications.js";
import {
  xAmzTargetListBillEstimateLineItemsSchema,
  type XAmzTargetListBillEstimateLineItems,
} from "../models/xamz-target-list-bill-estimate-line-items.js";
import {
  xAmzTargetListBillingViewSegmentsSchema,
  type XAmzTargetListBillingViewSegments,
} from "../models/xamz-target-list-billing-view-segments.js";
import {
  xAmzTargetListBusinessSupportAccountChargesSchema,
  type XAmzTargetListBusinessSupportAccountCharges,
} from "../models/xamz-target-list-business-support-account-charges.js";
import {
  xAmzTargetListBusinessSupportSubscriptionHistorySchema,
  type XAmzTargetListBusinessSupportSubscriptionHistory,
} from "../models/xamz-target-list-business-support-subscription-history.js";
import {
  xAmzTargetListCommitmentPurchaseAnalysesSchema,
  type XAmzTargetListCommitmentPurchaseAnalyses,
} from "../models/xamz-target-list-commitment-purchase-analyses.js";
import {
  xAmzTargetListContractualInvestmentSummariesSchema,
  type XAmzTargetListContractualInvestmentSummaries,
} from "../models/xamz-target-list-contractual-investment-summaries.js";
import {
  xAmzTargetListContractualInvestmentsSchema,
  type XAmzTargetListContractualInvestments,
} from "../models/xamz-target-list-contractual-investments.js";
import {
  xAmzTargetListCostAllocationTagBackfillHistorySchema,
  type XAmzTargetListCostAllocationTagBackfillHistory,
} from "../models/xamz-target-list-cost-allocation-tag-backfill-history.js";
import {
  xAmzTargetListCostCategoryResourceAssociationsSchema,
  type XAmzTargetListCostCategoryResourceAssociations,
} from "../models/xamz-target-list-cost-category-resource-associations.js";
import {
  xAmzTargetListEfficiencyMetricsSchema,
  type XAmzTargetListEfficiencyMetrics,
} from "../models/xamz-target-list-efficiency-metrics.js";
import {
  xAmzTargetListEnrollmentStatusesSchema,
  type XAmzTargetListEnrollmentStatuses,
} from "../models/xamz-target-list-enrollment-statuses.js";
import {
  xAmzTargetListEnterpriseSupportLinkedAccountChargesSchema,
  type XAmzTargetListEnterpriseSupportLinkedAccountCharges,
} from "../models/xamz-target-list-enterprise-support-linked-account-charges.js";
import {
  xAmzTargetListExecutionsSchema,
  type XAmzTargetListExecutions,
} from "../models/xamz-target-list-executions.js";
import {
  xAmzTargetListInvoiceSummariesSchema,
  type XAmzTargetListInvoiceSummaries,
} from "../models/xamz-target-list-invoice-summaries.js";
import {
  xAmzTargetListPriceListsSchema,
  type XAmzTargetListPriceLists,
} from "../models/xamz-target-list-price-lists.js";
import {
  xAmzTargetListProcurementPortalSuppliersSchema,
  type XAmzTargetListProcurementPortalSuppliers,
} from "../models/xamz-target-list-procurement-portal-suppliers.js";
import {
  xAmzTargetListProcurementPortalsSchema,
  type XAmzTargetListProcurementPortals,
} from "../models/xamz-target-list-procurement-portals.js";
import {
  xAmzTargetListRecommendationSummariesSchema,
  type XAmzTargetListRecommendationSummaries,
} from "../models/xamz-target-list-recommendation-summaries.js";
import {
  xAmzTargetListRecommendedActionsSchema,
  type XAmzTargetListRecommendedActions,
} from "../models/xamz-target-list-recommended-actions.js";
import {
  xAmzTargetListSavingsPlansPurchaseRecommendationGenerationSchema,
  type XAmzTargetListSavingsPlansPurchaseRecommendationGeneration,
} from "../models/xamz-target-list-savings-plans-purchase-recommendation-generation.js";
import { xAmzTargetListTablesSchema, type XAmzTargetListTables } from "../models/xamz-target-list-tables.js";
import {
  xAmzTargetRedeemCreditsSchema,
  type XAmzTargetRedeemCredits,
} from "../models/xamz-target-redeem-credits.js";
import {
  xAmzTargetSendProcurementPortalValidationSchema,
  type XAmzTargetSendProcurementPortalValidation,
} from "../models/xamz-target-send-procurement-portal-validation.js";
import {
  xAmzTargetStartCommitmentPurchaseAnalysisSchema,
  type XAmzTargetStartCommitmentPurchaseAnalysis,
} from "../models/xamz-target-start-commitment-purchase-analysis.js";
import {
  xAmzTargetStartCostAllocationTagBackfillSchema,
  type XAmzTargetStartCostAllocationTagBackfill,
} from "../models/xamz-target-start-cost-allocation-tag-backfill.js";
import {
  xAmzTargetStartSavingsPlansPurchaseRecommendationGenerationSchema,
  type XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration,
} from "../models/xamz-target-start-savings-plans-purchase-recommendation-generation.js";
import {
  xAmzTargetTagResourceSchema,
  type XAmzTargetTagResource,
} from "../models/xamz-target-tag-resource.js";
import {
  xAmzTargetUntagResourceSchema,
  type XAmzTargetUntagResource,
} from "../models/xamz-target-untag-resource.js";
import {
  xAmzTargetUpdateBillingPreferencesSchema,
  type XAmzTargetUpdateBillingPreferences,
} from "../models/xamz-target-update-billing-preferences.js";
import {
  xAmzTargetUpdateCostAllocationTagsStatusSchema,
  type XAmzTargetUpdateCostAllocationTagsStatus,
} from "../models/xamz-target-update-cost-allocation-tags-status.js";
import {
  xAmzTargetUpdateEnrollmentStatusSchema,
  type XAmzTargetUpdateEnrollmentStatus,
} from "../models/xamz-target-update-enrollment-status.js";
import {
  xAmzTargetUpdatePreferencesSchema,
  type XAmzTargetUpdatePreferences,
} from "../models/xamz-target-update-preferences.js";
import {
  xAmzTargetUpdateProcurementPortalPreferenceStatusSchema,
  type XAmzTargetUpdateProcurementPortalPreferenceStatus,
} from "../models/xamz-target-update-procurement-portal-preference-status.js";
import {
  xAmzTargetUpgradeAccountPlanSchema,
  type XAmzTargetUpgradeAccountPlan,
} from "../models/xamz-target-upgrade-account-plan.js";
import {
  xAmzTargetVerifyProcurementPortalValidationSchema,
  type XAmzTargetVerifyProcurementPortalValidation,
} from "../models/xamz-target-verify-procurement-portal-validation.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Accounts
   *
   * @remarks
   * Connects an array of account IDs in a consolidated billing family to a predefined billing
   * group. The account IDs must be a part of the consolidated billing family during the current
   * month, and not already associated with another billing group. The maximum number of accounts
   * that can be associated in one call is 30.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociateAccountsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  associateAccounts(
    request: Operations.AssociateAccountsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<AssociateAccountsOutput, Operations.AssociateAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/associate-accounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => associateAccountsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateAccountsOutputSchema },
        errorFactory: Operations.AssociateAccountsError,
      },
      options,
    );
  }

  /**
   * Associate Pricing Rules
   *
   * @remarks
   * Connects an array of PricingRuleArns to a defined PricingPlan. The maximum number
   * PricingRuleArn that can be associated in one call is 30.
   *
   * @returns Success
   *
   * @throws {@link Operations.AssociatePricingRulesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  associatePricingRules(
    request: Operations.AssociatePricingRulesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<AssociatePricingRulesOutput, Operations.AssociatePricingRulesError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/associate-pricing-rules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => associatePricingRulesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associatePricingRulesOutputSchema },
        errorFactory: Operations.AssociatePricingRulesError,
      },
      options,
    );
  }

  /**
   * Batch Associate Resources To Custom Line Item
   *
   * @remarks
   * Associates a batch of resources to a percentage custom line item.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchAssociateResourcesToCustomLineItemError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchAssociateResourcesToCustomLineItem(
    request: Operations.BatchAssociateResourcesToCustomLineItemRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchAssociateResourcesToCustomLineItemOutput,
    Operations.BatchAssociateResourcesToCustomLineItemError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/batch-associate-resources-to-custom-line-item",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchAssociateResourcesToCustomLineItemRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchAssociateResourcesToCustomLineItemOutputSchema },
        errorFactory: Operations.BatchAssociateResourcesToCustomLineItemError,
      },
      options,
    );
  }

  /**
   * Batch Delete Tax Registration
   *
   * @remarks
   * Deletes tax registration for multiple accounts in batch. This can be used to delete tax
   * registrations for up to five accounts in one batch. This API operation can't be used to delete
   * your tax registration in Brazil. Use the Payment preferences page in the Billing and Cost
   * Management console instead.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchDeleteTaxRegistrationApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchDeleteTaxRegistration(
    request: Operations.BatchDeleteTaxRegistrationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteTaxRegistrationResponse, Operations.BatchDeleteTaxRegistrationApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/BatchDeleteTaxRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchDeleteTaxRegistrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteTaxRegistrationResponseSchema },
        errorFactory: Operations.BatchDeleteTaxRegistrationApiError,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Resources From Custom Line Item
   *
   * @remarks
   * Disassociates a batch of resources from a percentage custom line item.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchDisassociateResourcesFromCustomLineItemError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchDisassociateResourcesFromCustomLineItem(
    request: Operations.BatchDisassociateResourcesFromCustomLineItemRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchDisassociateResourcesFromCustomLineItemOutput,
    Operations.BatchDisassociateResourcesFromCustomLineItemError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/batch-disassociate-resources-from-custom-line-item",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchDisassociateResourcesFromCustomLineItemRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDisassociateResourcesFromCustomLineItemOutputSchema },
        errorFactory: Operations.BatchDisassociateResourcesFromCustomLineItemError,
      },
      options,
    );
  }

  /**
   * Batch Get Invoice Profile
   *
   * @remarks
   * This gets the invoice profile associated with a set of accounts. The accounts must be linked
   * accounts under the requester management account organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetInvoiceProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchGetInvoiceProfile(
    request: Operations.BatchGetInvoiceProfileRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.BatchGetInvoiceProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi("/#BatchGetInvoiceProfile"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetBatchGetInvoiceProfileSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.BatchGetInvoiceProfileError,
      },
      options,
    );
  }

  /**
   * Batch Get Tax Exemptions
   *
   * @remarks
   * Get the active tax exemptions for a given list of accounts. The IAM action is
   * tax:GetExemptions.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetTaxExemptionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchGetTaxExemptions(
    request: Operations.BatchGetTaxExemptionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetTaxExemptionsResponse, Operations.BatchGetTaxExemptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/BatchGetTaxExemptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchGetTaxExemptionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetTaxExemptionsResponseSchema },
        errorFactory: Operations.BatchGetTaxExemptionsError,
      },
      options,
    );
  }

  /**
   * Batch Put Tax Registration
   *
   * @remarks
   * Adds or updates tax registration for multiple accounts in batch. This can be used to add or
   * update tax registrations for up to five accounts in one batch. You can't set a TRN if there's a
   * pending TRN. You'll need to delete the pending TRN first. To call this API operation for
   * specific countries, see the following country-specific requirements. Argentina RegistrationType
   * valid values are CUIT (Clave Única de Identificación Tributaria) and CDI (Clave de
   * Identificación). Bangladesh You must specify the tax registration certificate document in the
   * taxRegistrationDocuments field of the VerificationDetails object. Brazil You must complete the
   * tax registration process in the Payment preferences page in the Billing and Cost Management
   * console. After your TRN and billing address are verified, you can call this API operation. For
   * Amazon Web Services accounts created through Organizations, you can call this API operation
   * when you don't have a billing address. Colombia You can provide a Registro Único Tributario
   * (RUT) document in the verificationDetails field. If you provide the RUT document, you do not
   * need to provide address and legal name. These will be populated based on your document. Geo
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchPutTaxRegistrationApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  batchPutTaxRegistration(
    request: Operations.BatchPutTaxRegistrationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<BatchPutTaxRegistrationResponse, Operations.BatchPutTaxRegistrationApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/BatchPutTaxRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchPutTaxRegistrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchPutTaxRegistrationResponseSchema },
        errorFactory: Operations.BatchPutTaxRegistrationApiError,
      },
      options,
    );
  }

  /**
   * Create Billing Group
   *
   * @remarks
   * Creates a billing group that resembles a consolidated billing family that Amazon Web Services
   * charges, based off of the predefined pricing plan computation.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateBillingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createBillingGroup(
    request: Operations.CreateBillingGroupRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateBillingGroupOutput, Operations.CreateBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/create-billing-group"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createBillingGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createBillingGroupOutputSchema },
        errorFactory: Operations.CreateBillingGroupError,
      },
      options,
    );
  }

  /**
   * Create Custom Line Item
   *
   * @remarks
   * Creates a custom line item that can be used to create a one-time fixed charge that can be
   * applied to a single billing group for the current or previous billing period. The one-time
   * fixed charge is either a fee or discount.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateCustomLineItemError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createCustomLineItem(
    request: Operations.CreateCustomLineItemRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCustomLineItemOutput, Operations.CreateCustomLineItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/create-custom-line-item"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createCustomLineItemRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCustomLineItemOutputSchema },
        errorFactory: Operations.CreateCustomLineItemError,
      },
      options,
    );
  }

  /**
   * Create Pricing Plan
   *
   * @remarks
   * Creates a pricing plan that is used for computing Amazon Web Services charges for billing
   * groups.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePricingPlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createPricingPlan(
    request: Operations.CreatePricingPlanRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePricingPlanOutput, Operations.CreatePricingPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/create-pricing-plan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createPricingPlanRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPricingPlanOutputSchema },
        errorFactory: Operations.CreatePricingPlanError,
      },
      options,
    );
  }

  /**
   * Create Pricing Rule
   *
   * @remarks
   * Creates a pricing rule can be associated to a pricing plan, or a set of pricing plans.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePricingRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createPricingRule(
    request: Operations.CreatePricingRuleRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePricingRuleOutput, Operations.CreatePricingRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/create-pricing-rule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createPricingRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPricingRuleOutputSchema },
        errorFactory: Operations.CreatePricingRuleError,
      },
      options,
    );
  }

  /**
   * Create Savings Plan
   *
   * @remarks
   * Creates a Savings Plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateSavingsPlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  createSavingsPlan(
    request: Operations.CreateSavingsPlanRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSavingsPlanResponse, Operations.CreateSavingsPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverSavingsplansRegionAmazonawsCom("/CreateSavingsPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createSavingsPlanRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSavingsPlanResponseSchema },
        errorFactory: Operations.CreateSavingsPlanError,
      },
      options,
    );
  }

  /**
   * Delete Billing Group
   *
   * @remarks
   * Deletes a billing group.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteBillingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteBillingGroup(
    request: Operations.DeleteBillingGroupRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteBillingGroupOutput, Operations.DeleteBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/delete-billing-group"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteBillingGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteBillingGroupOutputSchema },
        errorFactory: Operations.DeleteBillingGroupError,
      },
      options,
    );
  }

  /**
   * Delete Custom Line Item
   *
   * @remarks
   * Deletes the custom line item identified by the given ARN in the current, or previous billing
   * period.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteCustomLineItemError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteCustomLineItem(
    request: Operations.DeleteCustomLineItemRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteCustomLineItemOutput, Operations.DeleteCustomLineItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/delete-custom-line-item"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteCustomLineItemRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteCustomLineItemOutputSchema },
        errorFactory: Operations.DeleteCustomLineItemError,
      },
      options,
    );
  }

  /**
   * Delete Pricing Plan
   *
   * @remarks
   * Deletes a pricing plan. The pricing plan must not be associated with any billing groups to
   * delete successfully.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeletePricingPlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deletePricingPlan(
    request: Operations.DeletePricingPlanRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DeletePricingPlanOutput, Operations.DeletePricingPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/delete-pricing-plan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deletePricingPlanRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deletePricingPlanOutputSchema },
        errorFactory: Operations.DeletePricingPlanError,
      },
      options,
    );
  }

  /**
   * Delete Pricing Rule
   *
   * @remarks
   * Deletes the pricing rule that's identified by the input Amazon Resource Name (ARN).
   *
   * @returns Success
   *
   * @throws {@link Operations.DeletePricingRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deletePricingRule(
    request: Operations.DeletePricingRuleRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DeletePricingRuleOutput, Operations.DeletePricingRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/delete-pricing-rule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deletePricingRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deletePricingRuleOutputSchema },
        errorFactory: Operations.DeletePricingRuleError,
      },
      options,
    );
  }

  /**
   * Delete Queued Savings Plan
   *
   * @remarks
   * Deletes the queued purchase for the specified Savings Plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteQueuedSavingsPlanError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteQueuedSavingsPlan(
    request: Operations.DeleteQueuedSavingsPlanRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteQueuedSavingsPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverSavingsplansRegionAmazonawsCom("/DeleteQueuedSavingsPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteQueuedSavingsPlanRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteQueuedSavingsPlanError,
      },
      options,
    );
  }

  /**
   * Delete Supplemental Tax Registration
   *
   * @remarks
   * Deletes a supplemental tax registration for a single account.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteSupplementalTaxRegistrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteSupplementalTaxRegistration(
    request: Operations.DeleteSupplementalTaxRegistrationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteSupplementalTaxRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/DeleteSupplementalTaxRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteSupplementalTaxRegistrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteSupplementalTaxRegistrationError,
      },
      options,
    );
  }

  /**
   * Delete Tax Registration
   *
   * @remarks
   * Deletes tax registration for a single account. This API operation can't be used to delete your
   * tax registration in Brazil. Use the Payment preferences page in the Billing and Cost Management
   * console instead.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteTaxRegistrationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  deleteTaxRegistration(
    request: Operations.DeleteTaxRegistrationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.DeleteTaxRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/DeleteTaxRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteTaxRegistrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.DeleteTaxRegistrationError,
      },
      options,
    );
  }

  /**
   * Describe Budget Action Histories
   *
   * @remarks
   * Describes a budget action history detail.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeBudgetActionHistoriesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeBudgetActionHistories(
    request: Operations.DescribeBudgetActionHistoriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeBudgetActionHistoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi(
          "/#DescribeBudgetActionHistories",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeBudgetActionHistoriesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeBudgetActionHistoriesError,
      },
      options,
    );
  }

  /**
   * Describe Budget Notifications For Account
   *
   * @remarks
   * Lists the budget names and notifications that are associated with an account.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeBudgetNotificationsForAccountError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeBudgetNotificationsForAccount(
    request: Operations.DescribeBudgetNotificationsForAccountRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeBudgetNotificationsForAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi(
          "/#DescribeBudgetNotificationsForAccount",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeBudgetNotificationsForAccountSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeBudgetNotificationsForAccountError,
      },
      options,
    );
  }

  /**
   * Describe Budget Performance History
   *
   * @remarks
   * Describes the history for DAILY, MONTHLY, and QUARTERLY budgets. Budget history isn't available
   * for ANNUAL budgets.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeBudgetPerformanceHistoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeBudgetPerformanceHistory(
    request: Operations.DescribeBudgetPerformanceHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeBudgetPerformanceHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBudgetActionsApi(
          "/#DescribeBudgetPerformanceHistory",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeBudgetPerformanceHistorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeBudgetPerformanceHistoryError,
      },
      options,
    );
  }

  /**
   * Describe Savings Plan Rates
   *
   * @remarks
   * Describes the rates for a specific, existing Savings Plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeSavingsPlanRatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeSavingsPlanRates(
    request: Operations.DescribeSavingsPlanRatesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeSavingsPlanRatesResponse, Operations.DescribeSavingsPlanRatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverSavingsplansRegionAmazonawsCom("/DescribeSavingsPlanRates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeSavingsPlanRatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeSavingsPlanRatesResponseSchema },
        errorFactory: Operations.DescribeSavingsPlanRatesError,
      },
      options,
    );
  }

  /**
   * Describe Savings Plans
   *
   * @remarks
   * Describes the specified Savings Plans.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeSavingsPlansError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeSavingsPlans(
    request: Operations.DescribeSavingsPlansRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeSavingsPlansResponse, Operations.DescribeSavingsPlansError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverSavingsplansRegionAmazonawsCom("/DescribeSavingsPlans"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeSavingsPlansRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeSavingsPlansResponseSchema },
        errorFactory: Operations.DescribeSavingsPlansError,
      },
      options,
    );
  }

  /**
   * Describe Savings Plans Offering Rates
   *
   * @remarks
   * Describes the offering rates for Savings Plans you might want to purchase.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeSavingsPlansOfferingRatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeSavingsPlansOfferingRates(
    request: Operations.DescribeSavingsPlansOfferingRatesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeSavingsPlansOfferingRatesResponse,
    Operations.DescribeSavingsPlansOfferingRatesError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverSavingsplansRegionAmazonawsCom("/DescribeSavingsPlansOfferingRates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeSavingsPlansOfferingRatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeSavingsPlansOfferingRatesResponseSchema },
        errorFactory: Operations.DescribeSavingsPlansOfferingRatesError,
      },
      options,
    );
  }

  /**
   * Describe Savings Plans Offerings
   *
   * @remarks
   * Describes the offerings for the specified Savings Plans.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeSavingsPlansOfferingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeSavingsPlansOfferings(
    request: Operations.DescribeSavingsPlansOfferingsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeSavingsPlansOfferingsResponse, Operations.DescribeSavingsPlansOfferingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverSavingsplansRegionAmazonawsCom("/DescribeSavingsPlansOfferings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => describeSavingsPlansOfferingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeSavingsPlansOfferingsResponseSchema },
        errorFactory: Operations.DescribeSavingsPlansOfferingsError,
      },
      options,
    );
  }

  /**
   * Describe Services
   *
   * @remarks
   * Returns the metadata for one service or a list of the metadata for all services. Use this
   * without a service code to get the service codes for all services. Use it with a service code,
   * such as AmazonEC2, to get information specific to that service, such as the attribute names
   * available for that service. For example, some of the attribute names available for EC2 are
   * volumeType, maxIopsVolume, operation, locationType, and instanceCapacity10xlarge.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeServicesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  describeServices(
    request: Operations.DescribeServicesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeServicesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverApiPricingRegionAmazonawsCom("/#DescribeServices"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeServicesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeServicesError,
      },
      options,
    );
  }

  /**
   * Disassociate Accounts
   *
   * @remarks
   * Removes the specified list of account IDs from the given billing group.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociateAccountsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disassociateAccounts(
    request: Operations.DisassociateAccountsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DisassociateAccountsOutput, Operations.DisassociateAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/disassociate-accounts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disassociateAccountsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disassociateAccountsOutputSchema },
        errorFactory: Operations.DisassociateAccountsError,
      },
      options,
    );
  }

  /**
   * Disassociate Pricing Rules
   *
   * @remarks
   * Disassociates a list of pricing rules from a pricing plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.DisassociatePricingRulesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  disassociatePricingRules(
    request: Operations.DisassociatePricingRulesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<DisassociatePricingRulesOutput, Operations.DisassociatePricingRulesError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/disassociate-pricing-rules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => disassociatePricingRulesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disassociatePricingRulesOutputSchema },
        errorFactory: Operations.DisassociatePricingRulesError,
      },
      options,
    );
  }

  /**
   * Get Account Activity
   *
   * @remarks
   * Returns a specific activity record that is available to the customer.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccountActivityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getAccountActivity(
    request: Operations.GetAccountActivityRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAccountActivityError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/#GetAccountActivity"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAccountActivitySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAccountActivityError,
      },
      options,
    );
  }

  /**
   * Get Account Plan State
   *
   * @remarks
   * This returns all of the information related to the state of the account plan related to Free
   * Tier.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAccountPlanStateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getAccountPlanState(
    request: Operations.GetAccountPlanStateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAccountPlanStateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/#GetAccountPlanState"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAccountPlanStateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAccountPlanStateError,
      },
      options,
    );
  }

  /**
   * Get Approximate Usage Records
   *
   * @remarks
   * Retrieves estimated usage records for hourly granularity or resource-level data at daily
   * granularity.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetApproximateUsageRecordsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getApproximateUsageRecords(
    request: Operations.GetApproximateUsageRecordsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetApproximateUsageRecordsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetApproximateUsageRecords"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetApproximateUsageRecordsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetApproximateUsageRecordsError,
      },
      options,
    );
  }

  /**
   * Get Attribute Values
   *
   * @remarks
   * Returns a list of attribute values. Attributes are similar to the details in a Price List API
   * offer file. For a list of available attributes, see Offer File Definitions in the Billing and
   * Cost Management User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAttributeValuesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getAttributeValues(
    request: Operations.GetAttributeValuesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAttributeValuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverApiPricingRegionAmazonawsCom("/#GetAttributeValues"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAttributeValuesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAttributeValuesError,
      },
      options,
    );
  }

  /**
   * Get Billing Group Cost Report
   *
   * @remarks
   * Retrieves the margin summary report, which includes the Amazon Web Services cost and charged
   * amount (pro forma cost) by Amazon Web Services service for a specific billing group.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetBillingGroupCostReportError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getBillingGroupCostReport(
    request: Operations.GetBillingGroupCostReportRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetBillingGroupCostReportOutput, Operations.GetBillingGroupCostReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/get-billing-group-cost-report",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getBillingGroupCostReportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getBillingGroupCostReportOutputSchema },
        errorFactory: Operations.GetBillingGroupCostReportError,
      },
      options,
    );
  }

  /**
   * Get Billing Preferences
   *
   * @remarks
   * Retrieves billing preferences for the specified feature. Each feature controls a distinct
   * billing capability: which accounts can share Reserved Instances or credits, whether billing
   * alerts are enabled, the historical record of sharing changes, and per-credit options.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetBillingPreferencesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getBillingPreferences(
    request: Operations.GetBillingPreferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetBillingPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#GetBillingPreferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetBillingPreferencesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetBillingPreferencesError,
      },
      options,
    );
  }

  /**
   * Get Billing Transfer Preference
   *
   * @remarks
   * Retrieves the auto billing group creation preference for a billing transfer.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetBillingTransferPreferenceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getBillingTransferPreference(
    request: Operations.GetBillingTransferPreferenceRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetBillingTransferPreferenceOutput, Operations.GetBillingTransferPreferenceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/get-billing-transfer-preference",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getBillingTransferPreferenceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getBillingTransferPreferenceOutputSchema },
        errorFactory: Operations.GetBillingTransferPreferenceError,
      },
      options,
    );
  }

  /**
   * Get Commitment Purchase Analysis
   *
   * @remarks
   * Retrieves a commitment purchase analysis result based on the AnalysisId.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCommitmentPurchaseAnalysisError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCommitmentPurchaseAnalysis(
    request: Operations.GetCommitmentPurchaseAnalysisRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCommitmentPurchaseAnalysisError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCommitmentPurchaseAnalysis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCommitmentPurchaseAnalysisSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCommitmentPurchaseAnalysisError,
      },
      options,
    );
  }

  /**
   * Get Contract Information
   *
   * @remarks
   * Returns information about a specific private pricing contract, including its term (duration),
   * eligible payer accounts, investment accounts, and legal entities. This operation is read-only.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetContractInformationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getContractInformation(
    request: Operations.GetContractInformationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetContractInformationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#GetContractInformation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetContractInformationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetContractInformationError,
      },
      options,
    );
  }

  /**
   * Get Cost And Usage Comparisons
   *
   * @remarks
   * Retrieves cost and usage comparisons for your account between two periods within the last 13
   * months. If you have enabled multi-year data at monthly granularity, you can go back up to 38
   * months.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCostAndUsageComparisonsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCostAndUsageComparisons(
    request: Operations.GetCostAndUsageComparisonsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCostAndUsageComparisonsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCostAndUsageComparisons"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCostAndUsageComparisonsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCostAndUsageComparisonsError,
      },
      options,
    );
  }

  /**
   * Get Cost Comparison Drivers
   *
   * @remarks
   * Retrieves key factors driving cost changes between two time periods within the last 13 months,
   * such as usage changes, discount changes, and commitment-based savings. If you have enabled
   * multi-year data at monthly granularity, you can go back up to 38 months.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCostComparisonDriversError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCostComparisonDrivers(
    request: Operations.GetCostComparisonDriversRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCostComparisonDriversError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetCostComparisonDrivers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCostComparisonDriversSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCostComparisonDriversError,
      },
      options,
    );
  }

  /**
   * Get Credit Allocation History
   *
   * @remarks
   * Returns the per-billing-month allocation history for credits applied to an Amazon Web Services
   * account's bills. Traverses the consolidated billing family to capture cross-account credit
   * applications. Supports pagination and optional filtering to a single credit.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCreditAllocationHistoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCreditAllocationHistory(
    request: Operations.GetCreditAllocationHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCreditAllocationHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#GetCreditAllocationHistory",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetCreditAllocationHistorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCreditAllocationHistoryError,
      },
      options,
    );
  }

  /**
   * Get Credits
   *
   * @remarks
   * Returns the list of Amazon Web Services account credits for the specified account. Each credit
   * includes its identifier, type, monetary amounts, applicable products, expiration, sharing
   * configuration, and current enabled status. When the caller is the management account of a
   * consolidated billing family and payerAccountFlag is true, the response aggregates credits
   * across the entire family. Otherwise, the response includes only credits owned by the account
   * specified in accountId.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCreditsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getCredits(
    request: Operations.GetCreditsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetCreditsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#GetCredits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetCreditsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetCreditsError,
      },
      options,
    );
  }

  /**
   * Get Enterprise Support Charge Summary
   *
   * @remarks
   * Returns a summary of Enterprise Support data aggregated across all accounts in the Enterprise
   * Support profile.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEnterpriseSupportChargeSummaryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getEnterpriseSupportChargeSummary(
    request: Operations.GetEnterpriseSupportChargeSummaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetEnterpriseSupportChargeSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#GetEnterpriseSupportChargeSummary",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEnterpriseSupportChargeSummarySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetEnterpriseSupportChargeSummaryError,
      },
      options,
    );
  }

  /**
   * Get Enterprise Support Contract Details
   *
   * @remarks
   * Returns Enterprise Support contract details.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetEnterpriseSupportContractDetailsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getEnterpriseSupportContractDetails(
    request: Operations.GetEnterpriseSupportContractDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetEnterpriseSupportContractDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#GetEnterpriseSupportContractDetails",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetEnterpriseSupportContractDetailsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetEnterpriseSupportContractDetailsError,
      },
      options,
    );
  }

  /**
   * Get Execution
   *
   * @remarks
   * Exports data based on the source data update.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetExecutionError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getExecution(
    request: Operations.GetExecutionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetExecutionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceExportApi("/#GetExecution"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetExecutionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetExecutionError,
      },
      options,
    );
  }

  /**
   * Get Free Tier Usage
   *
   * @remarks
   * Returns a list of all Free Tier usage objects that match your filters.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetFreeTierUsageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getFreeTierUsage(
    request: Operations.GetFreeTierUsageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetFreeTierUsageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/#GetFreeTierUsage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetFreeTierUsageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetFreeTierUsageError,
      },
      options,
    );
  }

  /**
   * Get Invoice PDF
   *
   * @remarks
   * Returns a URL to download the invoice document and supplemental documents associated with an
   * invoice. The URLs are pre-signed and have expiration time. For special cases like Brazil, where
   * Amazon Web Services generated invoice identifiers and government provided identifiers do not
   * match, use the Amazon Web Services generated invoice identifier when making API requests. To
   * grant IAM permission to use this operation, the caller needs the invoicing:GetInvoicePDF policy
   * action.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetInvoicePdfError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getInvoicePdf(
    request: Operations.GetInvoicePdfRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetInvoicePdfError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi("/#GetInvoicePDF"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetInvoicePdfSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetInvoicePdfError,
      },
      options,
    );
  }

  /**
   * Get Preferences
   *
   * @remarks
   * Returns a set of preferences for an account in order to add account-specific preferences into
   * the service. These preferences impact how the savings associated with recommendations are
   * presented—estimated savings after discounts or estimated savings before discounts, for example.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPreferencesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPreferences(
    request: Operations.GetPreferencesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.septenary("/#GetPreferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPreferencesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetPreferencesError,
      },
      options,
    );
  }

  /**
   * Get Price List File Url
   *
   * @remarks
   * This feature is in preview release and is subject to change. Your use of Amazon Web Services
   * Price List API is subject to the Beta Service Participation terms of the Amazon Web Services
   * Service Terms (Section 1.10). This returns the URL that you can retrieve your Price List file
   * from. This URL is based on the PriceListArn and FileFormat that you retrieve from the
   * ListPriceLists response.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPriceListFileUrlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getPriceListFileUrl(
    request: Operations.GetPriceListFileUrlRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetPriceListFileUrlError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverApiPricingRegionAmazonawsCom("/#GetPriceListFileUrl"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetPriceListFileUrlSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetPriceListFileUrlError,
      },
      options,
    );
  }

  /**
   * Get Products
   *
   * @remarks
   * Returns a list of all products that match the filter criteria.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetProductsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getProducts(
    request: Operations.GetProductsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetProductsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverApiPricingRegionAmazonawsCom("/#GetProducts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetProductsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetProductsError,
      },
      options,
    );
  }

  /**
   * Get Reservation Coverage
   *
   * @remarks
   * Retrieves the reservation coverage for your account, which you can use to see how much of your
   * Amazon Elastic Compute Cloud, Amazon ElastiCache, Amazon Relational Database Service, or Amazon
   * Redshift usage is covered by a reservation. An organization's management account can see the
   * coverage of the associated member accounts. This supports dimensions, cost categories, and
   * nested expressions. For any time period, you can filter data about reservation usage by the
   * following dimensions: AZ CACHE_ENGINE DATABASE_ENGINE DEPLOYMENT_OPTION INSTANCE_TYPE
   * LINKED_ACCOUNT OPERATING_SYSTEM PLATFORM REGION SERVICE TAG TENANCY To determine valid values
   * for a dimension, use the GetDimensionValues operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetReservationCoverageError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getReservationCoverage(
    request: Operations.GetReservationCoverageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetReservationCoverageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetReservationCoverage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetReservationCoverageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetReservationCoverageError,
      },
      options,
    );
  }

  /**
   * Get Reservation Utilization
   *
   * @remarks
   * Retrieves the reservation utilization for your account. Management account in an organization
   * have access to member accounts. You can filter data by dimensions in a time period. You can use
   * GetDimensionValues to determine the possible dimension values. Currently, you can group only by
   * SUBSCRIPTION_ID.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetReservationUtilizationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getReservationUtilization(
    request: Operations.GetReservationUtilizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetReservationUtilizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetReservationUtilization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetReservationUtilizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetReservationUtilizationError,
      },
      options,
    );
  }

  /**
   * Get Resource Policy
   *
   * @remarks
   * Returns the resource-based policy document attached to the resource in JSON format.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetResourcePolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getResourcePolicy(
    request: Operations.GetResourcePolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetResourcePolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#GetResourcePolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetResourcePolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetResourcePolicyError,
      },
      options,
    );
  }

  /**
   * Get Savings Plan Purchase Recommendation Details
   *
   * @remarks
   * Retrieves the details for a Savings Plan recommendation. These details include the hourly
   * data-points that construct the cost, coverage, and utilization charts.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSavingsPlanPurchaseRecommendationDetailsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getSavingsPlanPurchaseRecommendationDetails(
    request: Operations.GetSavingsPlanPurchaseRecommendationDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetSavingsPlanPurchaseRecommendationDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSavingsPlanPurchaseRecommendationDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetSavingsPlanPurchaseRecommendationDetailsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetSavingsPlanPurchaseRecommendationDetailsError,
      },
      options,
    );
  }

  /**
   * Get Savings Plans Coverage
   *
   * @remarks
   * Retrieves the Savings Plans covered for your account. This enables you to see how much of your
   * cost is covered by a Savings Plan. An organization’s management account can see the coverage of
   * the associated member accounts. This supports dimensions, cost categories, and nested
   * expressions. For any time period, you can filter data for Savings Plans usage with the
   * following dimensions: LINKED_ACCOUNT REGION SERVICE INSTANCE_FAMILY To determine valid values
   * for a dimension, use the GetDimensionValues operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSavingsPlansCoverageError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getSavingsPlansCoverage(
    request: Operations.GetSavingsPlansCoverageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetSavingsPlansCoverageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSavingsPlansCoverage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetSavingsPlansCoverageSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetSavingsPlansCoverageError,
      },
      options,
    );
  }

  /**
   * Get Savings Plans Utilization
   *
   * @remarks
   * Retrieves the Savings Plans utilization for your account across date ranges with daily or
   * monthly granularity. Management account in an organization have access to member accounts. You
   * can use GetDimensionValues in SAVINGS_PLANS to determine the possible dimension values. You
   * can't group by any dimension values for GetSavingsPlansUtilization.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSavingsPlansUtilizationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getSavingsPlansUtilization(
    request: Operations.GetSavingsPlansUtilizationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetSavingsPlansUtilizationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSavingsPlansUtilization"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetSavingsPlansUtilizationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetSavingsPlansUtilizationError,
      },
      options,
    );
  }

  /**
   * Get Savings Plans Utilization Details
   *
   * @remarks
   * Retrieves attribute data along with aggregate utilization and savings data for a given time
   * period. This doesn't support granular or grouped data (daily/monthly) in response. You can't
   * retrieve data by dates in a single response similar to GetSavingsPlanUtilization, but you have
   * the option to make multiple calls to GetSavingsPlanUtilizationDetails by providing individual
   * dates. You can use GetDimensionValues in SAVINGS_PLANS to determine the possible dimension
   * values. GetSavingsPlanUtilizationDetails internally groups data by SavingsPlansArn.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetSavingsPlansUtilizationDetailsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getSavingsPlansUtilizationDetails(
    request: Operations.GetSavingsPlansUtilizationDetailsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetSavingsPlansUtilizationDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSavingsPlansUtilizationDetails"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetSavingsPlansUtilizationDetailsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetSavingsPlansUtilizationDetailsError,
      },
      options,
    );
  }

  /**
   * Get Table
   *
   * @remarks
   * Returns the metadata for the specified table and table properties. This includes the list of
   * columns in the table schema, their data types, and column descriptions.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTableError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTable(
    request: Operations.GetTableRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTableError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceExportApi("/#GetTable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTableSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTableError,
      },
      options,
    );
  }

  /**
   * Get Tax Exemption Types
   *
   * @remarks
   * Get supported tax exemption types. The IAM action is tax:GetExemptions.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTaxExemptionTypesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTaxExemptionTypes(
    options?: RequestOptions,
  ): ApiPromise<GetTaxExemptionTypesResponse, Operations.GetTaxExemptionTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/GetTaxExemptionTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTaxExemptionTypesResponseSchema },
        errorFactory: Operations.GetTaxExemptionTypesError,
      },
      options,
    );
  }

  /**
   * Get Tax Inheritance
   *
   * @remarks
   * The get account tax inheritance status.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTaxInheritanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTaxInheritance(
    options?: RequestOptions,
  ): ApiPromise<GetTaxInheritanceResponse, Operations.GetTaxInheritanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/GetTaxInheritance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTaxInheritanceResponseSchema },
        errorFactory: Operations.GetTaxInheritanceError,
      },
      options,
    );
  }

  /**
   * Get Tax Registration
   *
   * @remarks
   * Retrieves tax registration for a single account.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTaxRegistrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTaxRegistration(
    request: Operations.GetTaxRegistrationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetTaxRegistrationResponse, Operations.GetTaxRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/GetTaxRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getTaxRegistrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getTaxRegistrationResponseSchema },
        errorFactory: Operations.GetTaxRegistrationError,
      },
      options,
    );
  }

  /**
   * Get Tax Registration Document
   *
   * @remarks
   * Downloads your tax documents to the Amazon S3 bucket that you specify in your request.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTaxRegistrationDocumentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  getTaxRegistrationDocument(
    request: Operations.GetTaxRegistrationDocumentRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<GetTaxRegistrationDocumentResponse, Operations.GetTaxRegistrationDocumentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/GetTaxRegistrationDocument"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getTaxRegistrationDocumentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getTaxRegistrationDocumentResponseSchema },
        errorFactory: Operations.GetTaxRegistrationDocumentError,
      },
      options,
    );
  }

  /**
   * List Account Activities
   *
   * @remarks
   * Returns a list of activities that are available. This operation supports pagination and
   * filtering by status.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAccountActivitiesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listAccountActivities(
    request: Operations.ListAccountActivitiesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAccountActivitiesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/#ListAccountActivities"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAccountActivitiesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAccountActivitiesError,
      },
      options,
    );
  }

  /**
   * List Account Associations
   *
   * @remarks
   * This is a paginated call to list linked accounts that are linked to the payer account for the
   * specified time period. If no information is provided, the current billing period is used. The
   * response will optionally include the billing group that's associated with the linked account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAccountAssociationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listAccountAssociations(
    request: Operations.ListAccountAssociationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListAccountAssociationsOutput, Operations.ListAccountAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/list-account-associations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listAccountAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAccountAssociationsOutputSchema },
        errorFactory: Operations.ListAccountAssociationsError,
      },
      options,
    );
  }

  /**
   * List Bill Estimate Commitments
   *
   * @remarks
   * Lists the commitments associated with a bill estimate.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBillEstimateCommitmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillEstimateCommitments(
    request: Operations.ListBillEstimateCommitmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListBillEstimateCommitmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#ListBillEstimateCommitments",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListBillEstimateCommitmentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListBillEstimateCommitmentsError,
      },
      options,
    );
  }

  /**
   * List Bill Estimate Input Commitment Modifications
   *
   * @remarks
   * Lists the input commitment modifications associated with a bill estimate.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBillEstimateInputCommitmentModificationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillEstimateInputCommitmentModifications(
    request: Operations.ListBillEstimateInputCommitmentModificationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListBillEstimateInputCommitmentModificationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#ListBillEstimateInputCommitmentModifications",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListBillEstimateInputCommitmentModificationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListBillEstimateInputCommitmentModificationsError,
      },
      options,
    );
  }

  /**
   * List Bill Estimate Input Usage Modifications
   *
   * @remarks
   * Lists the input usage modifications associated with a bill estimate.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBillEstimateInputUsageModificationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillEstimateInputUsageModifications(
    request: Operations.ListBillEstimateInputUsageModificationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListBillEstimateInputUsageModificationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#ListBillEstimateInputUsageModifications",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListBillEstimateInputUsageModificationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListBillEstimateInputUsageModificationsError,
      },
      options,
    );
  }

  /**
   * List Bill Estimate Line Items
   *
   * @remarks
   * Lists the line items associated with a bill estimate.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBillEstimateLineItemsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillEstimateLineItems(
    request: Operations.ListBillEstimateLineItemsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListBillEstimateLineItemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillEstimateApi(
          "/#ListBillEstimateLineItems",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListBillEstimateLineItemsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListBillEstimateLineItemsError,
      },
      options,
    );
  }

  /**
   * List Billing Group Cost Reports
   *
   * @remarks
   * A paginated call to retrieve a summary report of actual Amazon Web Services charges and the
   * calculated Amazon Web Services charges based on the associated pricing plan of a billing group.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBillingGroupCostReportsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillingGroupCostReports(
    request: Operations.ListBillingGroupCostReportsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListBillingGroupCostReportsOutput, Operations.ListBillingGroupCostReportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/list-billing-group-cost-reports",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listBillingGroupCostReportsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listBillingGroupCostReportsOutputSchema },
        errorFactory: Operations.ListBillingGroupCostReportsError,
      },
      options,
    );
  }

  /**
   * List Billing Groups
   *
   * @remarks
   * A paginated call to retrieve a list of billing groups for the given billing period. If you
   * don't provide a billing group, the current billing period is used.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBillingGroupsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillingGroups(
    request: Operations.ListBillingGroupsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListBillingGroupsOutput, Operations.ListBillingGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/list-billing-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listBillingGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listBillingGroupsOutputSchema },
        errorFactory: Operations.ListBillingGroupsError,
      },
      options,
    );
  }

  /**
   * List Billing View Segments
   *
   * @remarks
   * Lists the segments of a billing view over a given time period. Each segment identifies the
   * billing domain (PRO_FORMA or BILLABLE) and the account relationships that apply during its time
   * range. If you don't provide an arn, the response includes segments for the caller's PRIMARY
   * billing view. If a mid-period change occurs, the response includes multiple segments, each with
   * its own time range. The response omits hidden segments, so the segments it returns might not
   * cover the entire requested time period.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBillingViewSegmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBillingViewSegments(
    request: Operations.ListBillingViewSegmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListBillingViewSegmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#ListBillingViewSegments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListBillingViewSegmentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListBillingViewSegmentsError,
      },
      options,
    );
  }

  /**
   * List Business Support Account Charges
   *
   * @remarks
   * Returns Business Support charges broken down at the linked account level for a given billing
   * month.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBusinessSupportAccountChargesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBusinessSupportAccountCharges(
    request: Operations.ListBusinessSupportAccountChargesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListBusinessSupportAccountChargesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#ListBusinessSupportAccountCharges",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListBusinessSupportAccountChargesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListBusinessSupportAccountChargesError,
      },
      options,
    );
  }

  /**
   * List Business Support Subscription History
   *
   * @remarks
   * Returns the history of Business Support subscription contracts across accounts.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBusinessSupportSubscriptionHistoryError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listBusinessSupportSubscriptionHistory(
    request: Operations.ListBusinessSupportSubscriptionHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListBusinessSupportSubscriptionHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#ListBusinessSupportSubscriptionHistory",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListBusinessSupportSubscriptionHistorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListBusinessSupportSubscriptionHistoryError,
      },
      options,
    );
  }

  /**
   * List Commitment Purchase Analyses
   *
   * @remarks
   * Lists the commitment purchase analyses for your account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCommitmentPurchaseAnalysesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCommitmentPurchaseAnalyses(
    request: Operations.ListCommitmentPurchaseAnalysesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListCommitmentPurchaseAnalysesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCommitmentPurchaseAnalyses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListCommitmentPurchaseAnalysesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListCommitmentPurchaseAnalysesError,
      },
      options,
    );
  }

  /**
   * List Contractual Investment Summaries
   *
   * @remarks
   * Lists the investment summaries within a specific private pricing contract. This operation is
   * read-only and paginated.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListContractualInvestmentSummariesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listContractualInvestmentSummaries(
    request: Operations.ListContractualInvestmentSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListContractualInvestmentSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#ListContractualInvestmentSummaries",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListContractualInvestmentSummariesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListContractualInvestmentSummariesError,
      },
      options,
    );
  }

  /**
   * List Contractual Investments
   *
   * @remarks
   * Lists the investments within a specific investment summary. This operation is read-only and
   * paginated.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListContractualInvestmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listContractualInvestments(
    request: Operations.ListContractualInvestmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListContractualInvestmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#ListContractualInvestments",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListContractualInvestmentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListContractualInvestmentsError,
      },
      options,
    );
  }

  /**
   * List Cost Allocation Tag Backfill History
   *
   * @remarks
   * Retrieves a list of your historical cost allocation tag backfill requests.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCostAllocationTagBackfillHistoryError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCostAllocationTagBackfillHistory(
    request: Operations.ListCostAllocationTagBackfillHistoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListCostAllocationTagBackfillHistoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCostAllocationTagBackfillHistory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListCostAllocationTagBackfillHistorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListCostAllocationTagBackfillHistoryError,
      },
      options,
    );
  }

  /**
   * List Cost Category Resource Associations
   *
   * @remarks
   * Returns resource associations of all cost categories defined in the account. You have the
   * option to use CostCategoryArn to get the association for a specific cost category.
   * ListCostCategoryResourceAssociations supports pagination. The request can have a MaxResults
   * range up to 100.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCostCategoryResourceAssociationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCostCategoryResourceAssociations(
    request: Operations.ListCostCategoryResourceAssociationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListCostCategoryResourceAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCostCategoryResourceAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListCostCategoryResourceAssociationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListCostCategoryResourceAssociationsError,
      },
      options,
    );
  }

  /**
   * List Custom Line Item Versions
   *
   * @remarks
   * A paginated call to get a list of all custom line item versions.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCustomLineItemVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCustomLineItemVersions(
    request: Operations.ListCustomLineItemVersionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListCustomLineItemVersionsOutput, Operations.ListCustomLineItemVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/list-custom-line-item-versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listCustomLineItemVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCustomLineItemVersionsOutputSchema },
        errorFactory: Operations.ListCustomLineItemVersionsError,
      },
      options,
    );
  }

  /**
   * List Custom Line Items
   *
   * @remarks
   * A paginated call to get a list of all custom line items (FFLIs) for the given billing period.
   * If you don't provide a billing period, the current billing period is used.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCustomLineItemsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listCustomLineItems(
    request: Operations.ListCustomLineItemsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListCustomLineItemsOutput, Operations.ListCustomLineItemsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/list-custom-line-items"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listCustomLineItemsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCustomLineItemsOutputSchema },
        errorFactory: Operations.ListCustomLineItemsError,
      },
      options,
    );
  }

  /**
   * List Efficiency Metrics
   *
   * @remarks
   * Returns cost efficiency metrics aggregated over time and optionally grouped by a specified
   * dimension. The metrics provide insights into your cost optimization progress by tracking
   * estimated savings, spending, and measures how effectively you're optimizing your Cloud
   * resources. The operation supports both daily and monthly time granularities and allows grouping
   * results by account ID, Amazon Web Services Region. Results are returned as time-series data,
   * enabling you to analyze trends in your cost optimization performance over the specified time
   * period.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEfficiencyMetricsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listEfficiencyMetrics(
    request: Operations.ListEfficiencyMetricsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListEfficiencyMetricsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.septenary("/#ListEfficiencyMetrics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEfficiencyMetricsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListEfficiencyMetricsError,
      },
      options,
    );
  }

  /**
   * List Enrollment Statuses
   *
   * @remarks
   * Retrieves the enrollment status for an account. It can also return the list of accounts that
   * are enrolled under the organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEnrollmentStatusesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listEnrollmentStatuses(
    request: Operations.ListEnrollmentStatusesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListEnrollmentStatusesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.septenary("/#ListEnrollmentStatuses"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEnrollmentStatusesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListEnrollmentStatusesError,
      },
      options,
    );
  }

  /**
   * List Enterprise Support Linked Account Charges
   *
   * @remarks
   * Returns Support-eligible spend broken down at linked account level.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEnterpriseSupportLinkedAccountChargesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listEnterpriseSupportLinkedAccountCharges(
    request: Operations.ListEnterpriseSupportLinkedAccountChargesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListEnterpriseSupportLinkedAccountChargesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi(
          "/#ListEnterpriseSupportLinkedAccountCharges",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListEnterpriseSupportLinkedAccountChargesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListEnterpriseSupportLinkedAccountChargesError,
      },
      options,
    );
  }

  /**
   * List Executions
   *
   * @remarks
   * Lists the historical executions for the export.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListExecutionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listExecutions(
    request: Operations.ListExecutionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListExecutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceExportApi("/#ListExecutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListExecutionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListExecutionsError,
      },
      options,
    );
  }

  /**
   * List Invoice Summaries
   *
   * @remarks
   * Retrieves your invoice details programmatically, without line item details.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListInvoiceSummariesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listInvoiceSummaries(
    request: Operations.ListInvoiceSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListInvoiceSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi("/#ListInvoiceSummaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListInvoiceSummariesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListInvoiceSummariesError,
      },
      options,
    );
  }

  /**
   * List Price Lists
   *
   * @remarks
   * This feature is in preview release and is subject to change. Your use of Amazon Web Services
   * Price List API is subject to the Beta Service Participation terms of the Amazon Web Services
   * Service Terms (Section 1.10). This returns a list of Price List references that the requester
   * if authorized to view, given a ServiceCode, CurrencyCode, and an EffectiveDate. Use without a
   * RegionCode filter to list Price List references from all available Amazon Web Services Regions.
   * Use with a RegionCode filter to get the Price List reference that's specific to a specific
   * Amazon Web Services Region. You can use the PriceListArn from the response to get your
   * preferred Price List files through the GetPriceListFileUrl API.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPriceListsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listPriceLists(
    request: Operations.ListPriceListsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListPriceListsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverApiPricingRegionAmazonawsCom("/#ListPriceLists"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPriceListsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListPriceListsError,
      },
      options,
    );
  }

  /**
   * List Pricing Plans
   *
   * @remarks
   * A paginated call to get pricing plans for the given billing period. If you don't provide a
   * billing period, the current billing period is used.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPricingPlansError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listPricingPlans(
    request: Operations.ListPricingPlansRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListPricingPlansOutput, Operations.ListPricingPlansError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/list-pricing-plans"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listPricingPlansRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPricingPlansOutputSchema },
        errorFactory: Operations.ListPricingPlansError,
      },
      options,
    );
  }

  /**
   * List Pricing Plans Associated With Pricing Rule
   *
   * @remarks
   * A list of the pricing plans that are associated with a pricing rule.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPricingPlansAssociatedWithPricingRuleError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listPricingPlansAssociatedWithPricingRule(
    request: Operations.ListPricingPlansAssociatedWithPricingRuleRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListPricingPlansAssociatedWithPricingRuleOutput,
    Operations.ListPricingPlansAssociatedWithPricingRuleError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/list-pricing-plans-associated-with-pricing-rule",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listPricingPlansAssociatedWithPricingRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPricingPlansAssociatedWithPricingRuleOutputSchema },
        errorFactory: Operations.ListPricingPlansAssociatedWithPricingRuleError,
      },
      options,
    );
  }

  /**
   * List Pricing Rules
   *
   * @remarks
   * Describes a pricing rule that can be associated to a pricing plan, or set of pricing plans.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPricingRulesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listPricingRules(
    request: Operations.ListPricingRulesRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListPricingRulesOutput, Operations.ListPricingRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/list-pricing-rules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listPricingRulesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPricingRulesOutputSchema },
        errorFactory: Operations.ListPricingRulesError,
      },
      options,
    );
  }

  /**
   * List Pricing Rules Associated To Pricing Plan
   *
   * @remarks
   * Lists the pricing rules that are associated with a pricing plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPricingRulesAssociatedToPricingPlanError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listPricingRulesAssociatedToPricingPlan(
    request: Operations.ListPricingRulesAssociatedToPricingPlanRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListPricingRulesAssociatedToPricingPlanOutput,
    Operations.ListPricingRulesAssociatedToPricingPlanError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/list-pricing-rules-associated-to-pricing-plan",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listPricingRulesAssociatedToPricingPlanRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPricingRulesAssociatedToPricingPlanOutputSchema },
        errorFactory: Operations.ListPricingRulesAssociatedToPricingPlanError,
      },
      options,
    );
  }

  /**
   * List Procurement Portal Suppliers
   *
   * @remarks
   * Returns the suppliers configured for a specified procurement portal, including supplier
   * identifiers and associated metadata. For faster, more reliable responses, use pagination.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListProcurementPortalSuppliersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listProcurementPortalSuppliers(
    request: Operations.ListProcurementPortalSuppliersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListProcurementPortalSuppliersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi(
          "/#ListProcurementPortalSuppliers",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListProcurementPortalSuppliersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListProcurementPortalSuppliersError,
      },
      options,
    );
  }

  /**
   * List Procurement Portals
   *
   * @remarks
   * Returns the Amazon Web Services-supported procurement portals for e-invoice delivery and
   * purchase order retrieval. Each entry includes the portal identifier, name, and default feature
   * configurations, which define the supported document and attachment types. For faster, more
   * reliable responses, use pagination.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListProcurementPortalsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listProcurementPortals(
    request: Operations.ListProcurementPortalsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListProcurementPortalsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi("/#ListProcurementPortals"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListProcurementPortalsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListProcurementPortalsError,
      },
      options,
    );
  }

  /**
   * List Recommendation Summaries
   *
   * @remarks
   * Returns a concise representation of savings estimates for resources. Also returns de-duped
   * savings across different types of recommendations. The following filters are not supported for
   * this API: recommendationIds, resourceArns, and resourceIds.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRecommendationSummariesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listRecommendationSummaries(
    request: Operations.ListRecommendationSummariesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRecommendationSummariesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.septenary("/#ListRecommendationSummaries"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListRecommendationSummariesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRecommendationSummariesError,
      },
      options,
    );
  }

  /**
   * List Recommended Actions
   *
   * @remarks
   * Returns a list of recommended actions that match the filter criteria.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRecommendedActionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listRecommendedActions(
    request: Operations.ListRecommendedActionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRecommendedActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.denary("/#ListRecommendedActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRecommendedActionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRecommendedActionsError,
      },
      options,
    );
  }

  /**
   * List Resources Associated To Custom Line Item
   *
   * @remarks
   * List the resources that are associated to a custom line item.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListResourcesAssociatedToCustomLineItemError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listResourcesAssociatedToCustomLineItem(
    request: Operations.ListResourcesAssociatedToCustomLineItemRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListResourcesAssociatedToCustomLineItemOutput,
    Operations.ListResourcesAssociatedToCustomLineItemError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/list-resources-associated-to-custom-line-item",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listResourcesAssociatedToCustomLineItemRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listResourcesAssociatedToCustomLineItemOutputSchema },
        errorFactory: Operations.ListResourcesAssociatedToCustomLineItemError,
      },
      options,
    );
  }

  /**
   * List Savings Plans Purchase Recommendation Generation
   *
   * @remarks
   * Retrieves a list of your historical recommendation generations within the past 30 days.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSavingsPlansPurchaseRecommendationGenerationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listSavingsPlansPurchaseRecommendationGeneration(
    request: Operations.ListSavingsPlansPurchaseRecommendationGenerationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListSavingsPlansPurchaseRecommendationGenerationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSavingsPlansPurchaseRecommendationGeneration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListSavingsPlansPurchaseRecommendationGenerationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListSavingsPlansPurchaseRecommendationGenerationError,
      },
      options,
    );
  }

  /**
   * List Supplemental Tax Registrations
   *
   * @remarks
   * Retrieves supplemental tax registrations for a single account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListSupplementalTaxRegistrationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listSupplementalTaxRegistrations(
    request: Operations.ListSupplementalTaxRegistrationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListSupplementalTaxRegistrationsResponse, Operations.ListSupplementalTaxRegistrationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/ListSupplementalTaxRegistrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listSupplementalTaxRegistrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listSupplementalTaxRegistrationsResponseSchema },
        errorFactory: Operations.ListSupplementalTaxRegistrationsError,
      },
      options,
    );
  }

  /**
   * List Tables
   *
   * @remarks
   * Lists all available tables in data exports.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTablesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTables(
    request: Operations.ListTablesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTablesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceExportApi("/#ListTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTablesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTablesError,
      },
      options,
    );
  }

  /**
   * List Tax Exemptions
   *
   * @remarks
   * Retrieves the tax exemption of accounts listed in a consolidated billing family. The IAM action
   * is tax:GetExemptions.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTaxExemptionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTaxExemptions(
    request: Operations.ListTaxExemptionsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListTaxExemptionsResponse, Operations.ListTaxExemptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/ListTaxExemptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listTaxExemptionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listTaxExemptionsResponseSchema },
        errorFactory: Operations.ListTaxExemptionsError,
      },
      options,
    );
  }

  /**
   * List Tax Registrations
   *
   * @remarks
   * Retrieves the tax registration of accounts listed in a consolidated billing family. This can be
   * used to retrieve up to 100 accounts' tax registrations in one call (default 50).
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTaxRegistrationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  listTaxRegistrations(
    request: Operations.ListTaxRegistrationsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListTaxRegistrationsResponse, Operations.ListTaxRegistrationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/ListTaxRegistrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listTaxRegistrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listTaxRegistrationsResponseSchema },
        errorFactory: Operations.ListTaxRegistrationsError,
      },
      options,
    );
  }

  /**
   * Provide Anomaly Feedback
   *
   * @remarks
   * Modifies the feedback property of a given cost anomaly.
   *
   * @returns Success
   *
   * @throws {@link Operations.ProvideAnomalyFeedbackError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  provideAnomalyFeedback(
    request: Operations.ProvideAnomalyFeedbackRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ProvideAnomalyFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ProvideAnomalyFeedback"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsCostExplorerServiceOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ProvideAnomalyFeedbackError,
      },
      options,
    );
  }

  /**
   * Put Supplemental Tax Registration
   *
   * @remarks
   * Stores supplemental tax registration for a single account.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutSupplementalTaxRegistrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  putSupplementalTaxRegistration(
    request: Operations.PutSupplementalTaxRegistrationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<PutSupplementalTaxRegistrationResponse, Operations.PutSupplementalTaxRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/PutSupplementalTaxRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putSupplementalTaxRegistrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putSupplementalTaxRegistrationResponseSchema },
        errorFactory: Operations.PutSupplementalTaxRegistrationError,
      },
      options,
    );
  }

  /**
   * Put Tax Exemption
   *
   * @remarks
   * Adds the tax exemption for a single account or all accounts listed in a consolidated billing
   * family. The IAM action is tax:UpdateExemptions.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutTaxExemptionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  putTaxExemption(
    request: Operations.PutTaxExemptionRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<PutTaxExemptionResponse, Operations.PutTaxExemptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/PutTaxExemption"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putTaxExemptionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putTaxExemptionResponseSchema },
        errorFactory: Operations.PutTaxExemptionError,
      },
      options,
    );
  }

  /**
   * Put Tax Inheritance
   *
   * @remarks
   * The updated tax inheritance status.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutTaxInheritanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  putTaxInheritance(
    request: Operations.PutTaxInheritanceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.PutTaxInheritanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/PutTaxInheritance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getTaxInheritanceResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.PutTaxInheritanceError,
      },
      options,
    );
  }

  /**
   * Put Tax Registration
   *
   * @remarks
   * Adds or updates tax registration for a single account. You can't set a TRN if there's a pending
   * TRN. You'll need to delete the pending TRN first. To call this API operation for specific
   * countries, see the following country-specific requirements. Argentina RegistrationType valid
   * values are CUIT (Clave Única de Identificación Tributaria) and CDI (Clave de Identificación).
   * Bangladesh You must specify the tax registration certificate document in the
   * taxRegistrationDocuments field of the VerificationDetails object. Brazil You must complete the
   * tax registration process in the Payment preferences page in the Billing and Cost Management
   * console. After your TRN and billing address are verified, you can call this API operation. For
   * Amazon Web Services accounts created through Organizations, you can call this API operation
   * when you don't have a billing address. Colombia You can provide a Registro Único Tributario
   * (RUT) document in the verificationDetails field. If you provide the RUT document, you do not
   * need to provide address and legal name. These will be populated based on your document. Georgia
   * The valid personType values are Physical Person and Business. Indonesia PutTaxRegistration: The
   *
   * @returns Success
   *
   * @throws {@link Operations.PutTaxRegistrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  putTaxRegistration(
    request: Operations.PutTaxRegistrationRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<PutTaxRegistrationResponse, Operations.PutTaxRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverTaxRegionAmazonawsCom("/PutTaxRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => putTaxRegistrationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putTaxRegistrationResponseSchema },
        errorFactory: Operations.PutTaxRegistrationError,
      },
      options,
    );
  }

  /**
   * Redeem Credits
   *
   * @remarks
   * Redeems an Amazon Web Services promotional credit code on behalf of the calling account. On
   * success, a new credit is added to the account's credit ledger with the amount, validity period,
   * and applicable products defined by the promotion. The credit is then automatically applied to
   * subsequent bills according to the standard credit application order.
   *
   * @returns Success
   *
   * @throws {@link Operations.RedeemCreditsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  redeemCredits(
    request: Operations.RedeemCreditsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RedeemCreditsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#RedeemCredits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRedeemCreditsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RedeemCreditsError,
      },
      options,
    );
  }

  /**
   * Return Savings Plan
   *
   * @remarks
   * Returns the specified Savings Plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.ReturnSavingsPlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  returnSavingsPlan(
    request: Operations.ReturnSavingsPlanRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ReturnSavingsPlanResponse, Operations.ReturnSavingsPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverSavingsplansRegionAmazonawsCom("/ReturnSavingsPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => returnSavingsPlanRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: returnSavingsPlanResponseSchema },
        errorFactory: Operations.ReturnSavingsPlanError,
      },
      options,
    );
  }

  /**
   * Send Procurement Portal Validation
   *
   * @remarks
   * This feature API is subject to changing at any time. For more information, see the Amazon Web
   * Services Service Terms (Betas and Previews). Sends a validation request for a procurement
   * portal preference. This operation initiates the validation process by issuing a validation code
   * that confirms ownership and connectivity of the configured procurement portal endpoint. Use
   * VerifyProcurementPortalValidation to submit the received code and complete validation.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendProcurementPortalValidationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  sendProcurementPortalValidation(
    request: Operations.SendProcurementPortalValidationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SendProcurementPortalValidationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi(
          "/#SendProcurementPortalValidation",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetSendProcurementPortalValidationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SendProcurementPortalValidationError,
      },
      options,
    );
  }

  /**
   * Start Commitment Purchase Analysis
   *
   * @remarks
   * Specifies the parameters of a planned commitment purchase and starts the generation of the
   * analysis. This enables you to estimate the cost, coverage, and utilization impact of your
   * planned commitment purchases.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartCommitmentPurchaseAnalysisError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startCommitmentPurchaseAnalysis(
    request: Operations.StartCommitmentPurchaseAnalysisRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartCommitmentPurchaseAnalysisError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartCommitmentPurchaseAnalysis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartCommitmentPurchaseAnalysisSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartCommitmentPurchaseAnalysisError,
      },
      options,
    );
  }

  /**
   * Start Cost Allocation Tag Backfill
   *
   * @remarks
   * Request a cost allocation tag backfill. This will backfill the activation status (either active
   * or inactive) for all tag keys from para:BackfillFrom up to the time this request is made. You
   * can request a backfill once every 24 hours.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartCostAllocationTagBackfillError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startCostAllocationTagBackfill(
    request: Operations.StartCostAllocationTagBackfillRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartCostAllocationTagBackfillError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartCostAllocationTagBackfill"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartCostAllocationTagBackfillSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartCostAllocationTagBackfillError,
      },
      options,
    );
  }

  /**
   * Start Savings Plans Purchase Recommendation Generation
   *
   * @remarks
   * Requests a Savings Plans recommendation generation. This enables you to calculate a fresh set
   * of Savings Plans recommendations that takes your latest usage data and current Savings Plans
   * inventory into account. You can refresh Savings Plans recommendations up to three times daily
   * for a consolidated billing family. StartSavingsPlansPurchaseRecommendationGeneration has no
   * request syntax because no input parameters are needed to support this operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartSavingsPlansPurchaseRecommendationGenerationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  startSavingsPlansPurchaseRecommendationGeneration(
    request: Operations.StartSavingsPlansPurchaseRecommendationGenerationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartSavingsPlansPurchaseRecommendationGenerationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartSavingsPlansPurchaseRecommendationGeneration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartSavingsPlansPurchaseRecommendationGenerationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartSavingsPlansPurchaseRecommendationGenerationError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Associates the specified tags to a resource with the specified resourceArn. If existing tags on
   * a resource are not specified in the request parameters, they are not changed.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  tagResource(
    request: Operations.TagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.TagResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => tagsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.TagResourceError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * An API operation for adding one or more tags (key-value pairs) to a resource. You can use the
   * TagResource operation with a resource that already has tags. If you specify a new tag key for
   * the resource, this tag is appended to the list of tags associated with the resource. If you
   * specify a tag key that is already associated with the resource, the new tag value you specify
   * replaces the previous value for that tag. Although the maximum number of array members is 200,
   * user-tag maximum is 50. The remaining are reserved for Amazon Web Services use.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceAwsCostExplorerServiceOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  tagResourceAwsCostExplorerServiceOperationsApi(
    request: Operations.TagResourceAwsCostExplorerServiceOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.TagResourceAwsCostExplorerServiceOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.TagResourceAwsCostExplorerServiceOperationsApiError,
      },
      options,
    );
  }

  /**
   * Tag Resource
   *
   * @remarks
   * Adds the specified tags to the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  tagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfu(
    request: Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverSavingsplansRegionAmazonawsCom("/TagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => tagResourceRequestTagResourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Deletes specified tags from a resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  untagResource(
    request: Operations.UntagResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UntagResourceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/tags/{ResourceArn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ResourceArn", value: request.resourceArn, schema: s.string() }],
        query: [{ name: "tagKeys", value: request.tagKeys, schema: s.array(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UntagResourceError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify
   * the value.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceAwsCostExplorerServiceOperationsApiError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  untagResourceAwsCostExplorerServiceOperationsApi(
    request: Operations.UntagResourceAwsCostExplorerServiceOperationsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UntagResourceAwsCostExplorerServiceOperationsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UntagResourceAwsCostExplorerServiceOperationsApiError,
      },
      options,
    );
  }

  /**
   * Untag Resource
   *
   * @remarks
   * Removes the specified tags from the specified resource.
   *
   * @returns Success
   *
   * @throws {@link Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  untagResourceAwsCostExplorerServiceOperationsApiVariantEinmkl(
    request: Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.serverSavingsplansRegionAmazonawsCom("/UntagResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => untagResourceRequestUntagResourceSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError,
      },
      options,
    );
  }

  /**
   * Update Billing Group
   *
   * @remarks
   * This updates an existing billing group.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateBillingGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateBillingGroup(
    request: Operations.UpdateBillingGroupRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateBillingGroupOutput, Operations.UpdateBillingGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/update-billing-group"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateBillingGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBillingGroupOutputSchema },
        errorFactory: Operations.UpdateBillingGroupError,
      },
      options,
    );
  }

  /**
   * Update Billing Preferences
   *
   * @remarks
   * Updates billing preferences for the specified feature. Each feature targets a distinct billing
   * capability and has its own set of supported keys. The action sets the value for each provided
   * key; keys not present in the request are unchanged. Sharing keys (RI_SHARING, CREDIT_SHARING,
   * CREDIT_LEVEL_SHARING, and sharing keys under CREDIT_PREFERENCE_OPTIONS) may only be set by the
   * management account of a consolidated billing family. The credit/{creditId}/status key may be
   * set by member accounts for credits they own, or by the management account for any credit in the
   * family.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateBillingPreferencesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateBillingPreferences(
    request: Operations.UpdateBillingPreferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateBillingPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceBillingViewApi("/#UpdateBillingPreferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateBillingPreferencesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateBillingPreferencesError,
      },
      options,
    );
  }

  /**
   * Update Billing Transfer Preference
   *
   * @remarks
   * Sets the auto billing group creation preference for a billing transfer. When the preference is
   * enabled, Billing Conductor automatically creates an indirect billing transfer billing group in
   * your account, with the pricing plan that you specify, for each account that transfers its bill
   * to the bill source account of this billing transfer. The preference applies only to billing
   * groups that are created after you enable it. Enabling the preference requires the
   * iam:CreateServiceLinkedRole permission. While a pricing plan is specified in an enabled
   * preference, you can't delete that pricing plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateBillingTransferPreferenceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateBillingTransferPreference(
    request: Operations.UpdateBillingTransferPreferenceRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateBillingTransferPreferenceOutput, Operations.UpdateBillingTransferPreferenceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi(
          "/update-billing-transfer-preference",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amzn-Client-Token", value: request.xAmznClientToken, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateBillingTransferPreferenceRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBillingTransferPreferenceOutputSchema },
        errorFactory: Operations.UpdateBillingTransferPreferenceError,
      },
      options,
    );
  }

  /**
   * Update Cost Allocation Tags Status
   *
   * @remarks
   * Updates status for cost allocation tags in bulk, with maximum batch size of 20. If the tag
   * status that's updated is the same as the existing tag status, the request doesn't fail.
   * Instead, it doesn't have any effect on the tag status (for example, activating the active tag).
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCostAllocationTagsStatusApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateCostAllocationTagsStatus(
    request: Operations.UpdateCostAllocationTagsStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateCostAllocationTagsStatusApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateCostAllocationTagsStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateCostAllocationTagsStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateCostAllocationTagsStatusApiError,
      },
      options,
    );
  }

  /**
   * Update Custom Line Item
   *
   * @remarks
   * Update an existing custom line item in the current or previous billing period.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateCustomLineItemError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateCustomLineItem(
    request: Operations.UpdateCustomLineItemRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateCustomLineItemOutput, Operations.UpdateCustomLineItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/update-custom-line-item"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateCustomLineItemRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCustomLineItemOutputSchema },
        errorFactory: Operations.UpdateCustomLineItemError,
      },
      options,
    );
  }

  /**
   * Update Enrollment Status
   *
   * @remarks
   * Updates the enrollment (opt in and opt out) status of an account to the Cost Optimization Hub
   * service. If the account is a management account of an organization, this action can also be
   * used to enroll member accounts of the organization. You must have the appropriate permissions
   * to opt in to Cost Optimization Hub and to view its recommendations. When you opt in, Cost
   * Optimization Hub automatically creates a service-linked role in your account to access its
   * data.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateEnrollmentStatusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateEnrollmentStatus(
    request: Operations.UpdateEnrollmentStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateEnrollmentStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.septenary("/#UpdateEnrollmentStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateEnrollmentStatusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateEnrollmentStatusError,
      },
      options,
    );
  }

  /**
   * Update Preferences
   *
   * @remarks
   * Updates a set of preferences for an account in order to add account-specific preferences into
   * the service. These preferences impact how the savings associated with recommendations are
   * presented.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePreferencesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updatePreferences(
    request: Operations.UpdatePreferencesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdatePreferencesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.septenary("/#UpdatePreferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdatePreferencesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdatePreferencesError,
      },
      options,
    );
  }

  /**
   * Update Pricing Plan
   *
   * @remarks
   * This updates an existing pricing plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePricingPlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updatePricingPlan(
    request: Operations.UpdatePricingPlanRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdatePricingPlanOutput, Operations.UpdatePricingPlanError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/update-pricing-plan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updatePricingPlanRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePricingPlanOutputSchema },
        errorFactory: Operations.UpdatePricingPlanError,
      },
      options,
    );
  }

  /**
   * Update Pricing Rule
   *
   * @remarks
   * Updates an existing pricing rule.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdatePricingRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updatePricingRule(
    request: Operations.UpdatePricingRuleRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<UpdatePricingRuleOutput, Operations.UpdatePricingRuleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceOperationsApi("/update-pricing-rule"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updatePricingRuleRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePricingRuleOutputSchema },
        errorFactory: Operations.UpdatePricingRuleError,
      },
      options,
    );
  }

  /**
   * Update Procurement Portal Preference Status
   *
   * @remarks
   * This feature API is subject to changing at any time. For more information, see the Amazon Web
   * Services Service Terms (Betas and Previews). Updates the status of a procurement portal
   * preference, including the activation state of e-invoice delivery and purchase order retrieval
   * features.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateProcurementPortalPreferenceStatusError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  updateProcurementPortalPreferenceStatus(
    request: Operations.UpdateProcurementPortalPreferenceStatusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateProcurementPortalPreferenceStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi(
          "/#UpdateProcurementPortalPreferenceStatus",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateProcurementPortalPreferenceStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateProcurementPortalPreferenceStatusError,
      },
      options,
    );
  }

  /**
   * Upgrade Account Plan
   *
   * @remarks
   * The account plan type for the Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpgradeAccountPlanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  upgradeAccountPlan(
    request: Operations.UpgradeAccountPlanRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpgradeAccountPlanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.quaternary("/#UpgradeAccountPlan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpgradeAccountPlanSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpgradeAccountPlanError,
      },
      options,
    );
  }

  /**
   * Verify Procurement Portal Validation
   *
   * @remarks
   * This feature API is subject to changing at any time. For more information, see the Amazon Web
   * Services Service Terms (Betas and Previews). Submits a validation code to complete the
   * validation of a procurement portal preference. Use this operation after calling
   * SendProcurementPortalValidation to confirm ownership and connectivity of the configured
   * procurement portal endpoint.
   *
   * @returns Success
   *
   * @throws {@link Operations.VerifyProcurementPortalValidationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonBillingAndCostManagementError} when no usable response was produced: a
   * connection failure, a timeout, a body that would not decode, a value that would not encode, or
   * a credential that could not be obtained
   */
  verifyProcurementPortalValidation(
    request: Operations.VerifyProcurementPortalValidationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.VerifyProcurementPortalValidationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsCostExplorerServiceInvoiceUnitApi(
          "/#VerifyProcurementPortalValidation",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetVerifyProcurementPortalValidationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.VerifyProcurementPortalValidationError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AssociateAccountsRequestParams = {
    body?: AssociateAccountsRequest;
  };

  export class AssociateAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"serviceLimitExceededException", ServiceLimitExceededException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAccountsError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceLimitExceededException",
        decode: { kind: "json", schema: serviceLimitExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type AssociatePricingRulesRequestParams = {
    body?: AssociatePricingRulesRequest;
  };

  export class AssociatePricingRulesError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"serviceLimitExceededException", ServiceLimitExceededException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociatePricingRulesError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceLimitExceededException",
        decode: { kind: "json", schema: serviceLimitExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type BatchAssociateResourcesToCustomLineItemRequestParams = {
    body?: BatchAssociateResourcesToCustomLineItemRequest;
  };

  export class BatchAssociateResourcesToCustomLineItemError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"serviceLimitExceededException", ServiceLimitExceededException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateResourcesToCustomLineItemError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceLimitExceededException",
        decode: { kind: "json", schema: serviceLimitExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type BatchDeleteTaxRegistrationRequestParams = {
    body?: BatchDeleteTaxRegistrationRequest;
  };

  export class BatchDeleteTaxRegistrationApiError extends ApiError {
    declare readonly payload:
      | Declared<"taxConflictException", TaxConflictException>
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteTaxRegistrationApiError> = [
      { on: 409, kind: "taxConflictException", decode: { kind: "json", schema: taxConflictExceptionSchema } },
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type BatchDisassociateResourcesFromCustomLineItemRequestParams = {
    body?: BatchDisassociateResourcesFromCustomLineItemRequest;
  };

  export class BatchDisassociateResourcesFromCustomLineItemError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateResourcesFromCustomLineItemError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type BatchGetInvoiceProfileRequestParams = {
    xAmzTarget: XAmzTargetBatchGetInvoiceProfile;
  };

  export class BatchGetInvoiceProfileError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetInvoiceProfileError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchGetTaxExemptionsRequestParams = {
    body?: BatchGetTaxExemptionsRequest;
  };

  export class BatchGetTaxExemptionsError extends ApiError {
    declare readonly payload:
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetTaxExemptionsError> = [
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type BatchPutTaxRegistrationRequestParams = {
    body?: BatchPutTaxRegistrationRequest;
  };

  export class BatchPutTaxRegistrationApiError extends ApiError {
    declare readonly payload:
      | Declared<"taxConflictException", TaxConflictException>
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchPutTaxRegistrationApiError> = [
      { on: 409, kind: "taxConflictException", decode: { kind: "json", schema: taxConflictExceptionSchema } },
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type CreateBillingGroupRequestParams = {
    /**
     * A unique, case-sensitive identifier that you specify to ensure idempotency of the request.
     * Idempotency ensures that an API request completes no more than one time. With an idempotent
     * request, if the original request completes successfully, any subsequent retries complete
     * successfully without performing any further actions.
     */
    xAmznClientToken?: string;
    body?: CreateBillingGroupRequest;
  };

  export class CreateBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"serviceLimitExceededException", ServiceLimitExceededException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBillingGroupError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceLimitExceededException",
        decode: { kind: "json", schema: serviceLimitExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type CreateCustomLineItemRequestParams = {
    /**
     * A unique, case-sensitive identifier that you specify to ensure idempotency of the request.
     * Idempotency ensures that an API request completes no more than one time. With an idempotent
     * request, if the original request completes successfully, any subsequent retries complete
     * successfully without performing any further actions.
     */
    xAmznClientToken?: string;
    body?: CreateCustomLineItemRequest;
  };

  export class CreateCustomLineItemError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"serviceLimitExceededException", ServiceLimitExceededException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCustomLineItemError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceLimitExceededException",
        decode: { kind: "json", schema: serviceLimitExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type CreatePricingPlanRequestParams = {
    /**
     * A unique, case-sensitive identifier that you specify to ensure idempotency of the request.
     * Idempotency ensures that an API request completes no more than one time. With an idempotent
     * request, if the original request completes successfully, any subsequent retries complete
     * successfully without performing any further actions.
     */
    xAmznClientToken?: string;
    body?: CreatePricingPlanRequest;
  };

  export class CreatePricingPlanError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"serviceLimitExceededException", ServiceLimitExceededException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePricingPlanError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceLimitExceededException",
        decode: { kind: "json", schema: serviceLimitExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type CreatePricingRuleRequestParams = {
    /**
     * A unique, case-sensitive identifier that you specify to ensure idempotency of the request.
     * Idempotency ensures that an API request completes no more than one time. With an idempotent
     * request, if the original request completes successfully, any subsequent retries complete
     * successfully without performing any further actions.
     */
    xAmznClientToken?: string;
    body?: CreatePricingRuleRequest;
  };

  export class CreatePricingRuleError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"serviceLimitExceededException", ServiceLimitExceededException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePricingRuleError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceLimitExceededException",
        decode: { kind: "json", schema: serviceLimitExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type CreateSavingsPlanRequestParams = {
    body?: CreateSavingsPlanRequest;
  };

  export class CreateSavingsPlanError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"savingsplansResourceNotFoundException", SavingsplansResourceNotFoundException>
      | Declared<"savingsplansServiceQuotaExceededException", SavingsplansServiceQuotaExceededException>
      | Declared<"savingsplansValidationException", SavingsplansValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSavingsPlanError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "savingsplansResourceNotFoundException",
        decode: { kind: "json", schema: savingsplansResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "savingsplansServiceQuotaExceededException",
        decode: { kind: "json", schema: savingsplansServiceQuotaExceededExceptionSchema },
      },
      {
        on: 400,
        kind: "savingsplansValidationException",
        decode: { kind: "json", schema: savingsplansValidationExceptionSchema },
      },
    ];
  }

  export type DeleteBillingGroupRequestParams = {
    body?: DeleteBillingGroupRequest;
  };

  export class DeleteBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBillingGroupError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type DeleteCustomLineItemRequestParams = {
    body?: DeleteCustomLineItemRequest;
  };

  export class DeleteCustomLineItemError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCustomLineItemError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type DeletePricingPlanRequestParams = {
    body?: DeletePricingPlanRequest;
  };

  export class DeletePricingPlanError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePricingPlanError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type DeletePricingRuleRequestParams = {
    body?: DeletePricingRuleRequest;
  };

  export class DeletePricingRuleError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePricingRuleError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type DeleteQueuedSavingsPlanRequestParams = {
    body?: DeleteQueuedSavingsPlanRequest;
  };

  export class DeleteQueuedSavingsPlanError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"savingsplansResourceNotFoundException", SavingsplansResourceNotFoundException>
      | Declared<"savingsplansServiceQuotaExceededException", SavingsplansServiceQuotaExceededException>
      | Declared<"savingsplansValidationException", SavingsplansValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQueuedSavingsPlanError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "savingsplansResourceNotFoundException",
        decode: { kind: "json", schema: savingsplansResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "savingsplansServiceQuotaExceededException",
        decode: { kind: "json", schema: savingsplansServiceQuotaExceededExceptionSchema },
      },
      {
        on: 400,
        kind: "savingsplansValidationException",
        decode: { kind: "json", schema: savingsplansValidationExceptionSchema },
      },
    ];
  }

  export type DeleteSupplementalTaxRegistrationRequestParams = {
    body?: DeleteSupplementalTaxRegistrationRequest;
  };

  export class DeleteSupplementalTaxRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"taxConflictException", TaxConflictException>
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSupplementalTaxRegistrationError> = [
      { on: 409, kind: "taxConflictException", decode: { kind: "json", schema: taxConflictExceptionSchema } },
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type DeleteTaxRegistrationRequestParams = {
    body?: DeleteTaxRegistrationRequest;
  };

  export class DeleteTaxRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"taxConflictException", TaxConflictException>
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTaxRegistrationError> = [
      { on: 409, kind: "taxConflictException", decode: { kind: "json", schema: taxConflictExceptionSchema } },
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type DescribeBudgetActionHistoriesRequestParams = {
    xAmzTarget: XAmzTargetDescribeBudgetActionHistories;
  };

  export class DescribeBudgetActionHistoriesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBudgetActionHistoriesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBudgetNotificationsForAccountRequestParams = {
    xAmzTarget: XAmzTargetDescribeBudgetNotificationsForAccount;
  };

  export class DescribeBudgetNotificationsForAccountError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBudgetNotificationsForAccountError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeBudgetPerformanceHistoryRequestParams = {
    xAmzTarget: XAmzTargetDescribeBudgetPerformanceHistory;
  };

  export class DescribeBudgetPerformanceHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBudgetPerformanceHistoryError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSavingsPlanRatesRequestParams = {
    body?: DescribeSavingsPlanRatesRequest;
  };

  export class DescribeSavingsPlanRatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"savingsplansResourceNotFoundException", SavingsplansResourceNotFoundException>
      | Declared<"savingsplansValidationException", SavingsplansValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSavingsPlanRatesError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "savingsplansResourceNotFoundException",
        decode: { kind: "json", schema: savingsplansResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "savingsplansValidationException",
        decode: { kind: "json", schema: savingsplansValidationExceptionSchema },
      },
    ];
  }

  export type DescribeSavingsPlansRequestParams = {
    body?: DescribeSavingsPlansRequest;
  };

  export class DescribeSavingsPlansError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"savingsplansValidationException", SavingsplansValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSavingsPlansError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "savingsplansValidationException",
        decode: { kind: "json", schema: savingsplansValidationExceptionSchema },
      },
    ];
  }

  export type DescribeSavingsPlansOfferingRatesRequestParams = {
    body?: DescribeSavingsPlansOfferingRatesRequest;
  };

  export class DescribeSavingsPlansOfferingRatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"savingsplansValidationException", SavingsplansValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSavingsPlansOfferingRatesError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "savingsplansValidationException",
        decode: { kind: "json", schema: savingsplansValidationExceptionSchema },
      },
    ];
  }

  export type DescribeSavingsPlansOfferingsRequestParams = {
    body?: DescribeSavingsPlansOfferingsRequest;
  };

  export class DescribeSavingsPlansOfferingsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"savingsplansValidationException", SavingsplansValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSavingsPlansOfferingsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "savingsplansValidationException",
        decode: { kind: "json", schema: savingsplansValidationExceptionSchema },
      },
    ];
  }

  export type DescribeServicesRequestParams = {
    xAmzTarget: XAmzTargetDescribeServices;
  };

  export class DescribeServicesError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeServicesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateAccountsRequestParams = {
    body?: DisassociateAccountsRequest;
  };

  export class DisassociateAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAccountsError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type DisassociatePricingRulesRequestParams = {
    body?: DisassociatePricingRulesRequest;
  };

  export class DisassociatePricingRulesError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociatePricingRulesError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type GetAccountActivityRequestParams = {
    xAmzTarget: XAmzTargetGetAccountActivity;
  };

  export class GetAccountActivityError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountActivityError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAccountPlanStateRequest = {
    xAmzTarget: XAmzTargetGetAccountPlanState;
  };

  export class GetAccountPlanStateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountPlanStateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetApproximateUsageRecordsRequestParams = {
    xAmzTarget: XAmzTargetGetApproximateUsageRecords;
  };

  export class GetApproximateUsageRecordsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetApproximateUsageRecordsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAttributeValuesRequestParams = {
    xAmzTarget: XAmzTargetGetAttributeValues;
  };

  export class GetAttributeValuesError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAttributeValuesError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetBillingGroupCostReportRequestParams = {
    body?: GetBillingGroupCostReportRequest;
  };

  export class GetBillingGroupCostReportError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBillingGroupCostReportError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type GetBillingPreferencesRequestParams = {
    xAmzTarget: XAmzTargetGetBillingPreferences;
  };

  export class GetBillingPreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBillingPreferencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetBillingTransferPreferenceRequestParams = {
    body?: GetBillingTransferPreferenceRequest;
  };

  export class GetBillingTransferPreferenceError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBillingTransferPreferenceError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type GetCommitmentPurchaseAnalysisRequestParams = {
    xAmzTarget: XAmzTargetGetCommitmentPurchaseAnalysis;
  };

  export class GetCommitmentPurchaseAnalysisError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCommitmentPurchaseAnalysisError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetContractInformationRequestParams = {
    xAmzTarget: XAmzTargetGetContractInformation;
  };

  export class GetContractInformationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContractInformationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCostAndUsageComparisonsRequestParams = {
    xAmzTarget: XAmzTargetGetCostAndUsageComparisons;
  };

  export class GetCostAndUsageComparisonsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCostAndUsageComparisonsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetCostComparisonDriversRequestParams = {
    xAmzTarget: XAmzTargetGetCostComparisonDrivers;
  };

  export class GetCostComparisonDriversError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetCostComparisonDriversError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetCreditAllocationHistoryRequestParams = {
    xAmzTarget: XAmzTargetGetCreditAllocationHistory;
  };

  export class GetCreditAllocationHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCreditAllocationHistoryError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetCreditsRequestParams = {
    xAmzTarget: XAmzTargetGetCredits;
  };

  export class GetCreditsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCreditsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetEnterpriseSupportChargeSummaryRequestParams = {
    xAmzTarget: XAmzTargetGetEnterpriseSupportChargeSummary;
  };

  export class GetEnterpriseSupportChargeSummaryError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnterpriseSupportChargeSummaryError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetEnterpriseSupportContractDetailsRequestParams = {
    xAmzTarget: XAmzTargetGetEnterpriseSupportContractDetails;
  };

  export class GetEnterpriseSupportContractDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEnterpriseSupportContractDetailsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetExecutionRequestParams = {
    xAmzTarget: XAmzTargetGetExecution;
  };

  export class GetExecutionError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExecutionError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetFreeTierUsageRequestParams = {
    xAmzTarget: XAmzTargetGetFreeTierUsage;
  };

  export class GetFreeTierUsageError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFreeTierUsageError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetInvoicePdfRequestParams = {
    xAmzTarget: XAmzTargetGetInvoicePdf;
  };

  export class GetInvoicePdfError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInvoicePdfError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPreferencesRequest = {
    xAmzTarget: XAmzTargetGetPreferences;
  };

  export class GetPreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPreferencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetPriceListFileUrlRequestParams = {
    xAmzTarget: XAmzTargetGetPriceListFileUrl;
  };

  export class GetPriceListFileUrlError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPriceListFileUrlError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetProductsRequestParams = {
    xAmzTarget: XAmzTargetGetProducts;
  };

  export class GetProductsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProductsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type GetReservationCoverageRequestParams = {
    xAmzTarget: XAmzTargetGetReservationCoverage;
  };

  export class GetReservationCoverageError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetReservationCoverageError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetReservationUtilizationRequestParams = {
    xAmzTarget: XAmzTargetGetReservationUtilization;
  };

  export class GetReservationUtilizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetReservationUtilizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetResourcePolicyRequestParams = {
    xAmzTarget: XAmzTargetGetResourcePolicy;
  };

  export class GetResourcePolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetResourcePolicyError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSavingsPlanPurchaseRecommendationDetailsRequestParams = {
    xAmzTarget: XAmzTargetGetSavingsPlanPurchaseRecommendationDetails;
  };

  export class GetSavingsPlanPurchaseRecommendationDetailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSavingsPlanPurchaseRecommendationDetailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSavingsPlansCoverageRequestParams = {
    xAmzTarget: XAmzTargetGetSavingsPlansCoverage;
  };

  export class GetSavingsPlansCoverageError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSavingsPlansCoverageError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSavingsPlansUtilizationRequestParams = {
    xAmzTarget: XAmzTargetGetSavingsPlansUtilization;
  };

  export class GetSavingsPlansUtilizationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSavingsPlansUtilizationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetSavingsPlansUtilizationDetailsRequestParams = {
    xAmzTarget: XAmzTargetGetSavingsPlansUtilizationDetails;
  };

  export class GetSavingsPlansUtilizationDetailsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSavingsPlansUtilizationDetailsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTableRequestParams = {
    xAmzTarget: XAmzTargetGetTable;
  };

  export class GetTableError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTableError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export class GetTaxExemptionTypesError extends ApiError {
    declare readonly payload:
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTaxExemptionTypesError> = [
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export class GetTaxInheritanceError extends ApiError {
    declare readonly payload:
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTaxInheritanceError> = [
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type GetTaxRegistrationRequestParams = {
    body?: GetTaxRegistrationRequest;
  };

  export class GetTaxRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTaxRegistrationError> = [
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type GetTaxRegistrationDocumentRequestParams = {
    body?: GetTaxRegistrationDocumentRequest;
  };

  export class GetTaxRegistrationDocumentError extends ApiError {
    declare readonly payload:
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTaxRegistrationDocumentError> = [
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type ListAccountActivitiesRequestParams = {
    xAmzTarget: XAmzTargetListAccountActivities;
  };

  export class ListAccountActivitiesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountActivitiesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAccountAssociationsRequestParams = {
    body?: ListAccountAssociationsRequest;
  };

  export class ListAccountAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountAssociationsError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListBillEstimateCommitmentsRequestParams = {
    xAmzTarget: XAmzTargetListBillEstimateCommitments;
  };

  export class ListBillEstimateCommitmentsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillEstimateCommitmentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListBillEstimateInputCommitmentModificationsRequestParams = {
    xAmzTarget: XAmzTargetListBillEstimateInputCommitmentModifications;
  };

  export class ListBillEstimateInputCommitmentModificationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillEstimateInputCommitmentModificationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListBillEstimateInputUsageModificationsRequestParams = {
    xAmzTarget: XAmzTargetListBillEstimateInputUsageModifications;
  };

  export class ListBillEstimateInputUsageModificationsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillEstimateInputUsageModificationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListBillEstimateLineItemsRequestParams = {
    xAmzTarget: XAmzTargetListBillEstimateLineItems;
  };

  export class ListBillEstimateLineItemsError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error404", undefined>
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillEstimateLineItemsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListBillingGroupCostReportsRequestParams = {
    body?: ListBillingGroupCostReportsRequest;
  };

  export class ListBillingGroupCostReportsError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillingGroupCostReportsError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListBillingGroupsRequestParams = {
    body?: ListBillingGroupsRequest;
  };

  export class ListBillingGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillingGroupsError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListBillingViewSegmentsRequestParams = {
    xAmzTarget: XAmzTargetListBillingViewSegments;
  };

  export class ListBillingViewSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBillingViewSegmentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListBusinessSupportAccountChargesRequestParams = {
    xAmzTarget: XAmzTargetListBusinessSupportAccountCharges;
  };

  export class ListBusinessSupportAccountChargesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBusinessSupportAccountChargesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListBusinessSupportSubscriptionHistoryRequestParams = {
    xAmzTarget: XAmzTargetListBusinessSupportSubscriptionHistory;
  };

  export class ListBusinessSupportSubscriptionHistoryError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBusinessSupportSubscriptionHistoryError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListCommitmentPurchaseAnalysesRequestParams = {
    xAmzTarget: XAmzTargetListCommitmentPurchaseAnalyses;
  };

  export class ListCommitmentPurchaseAnalysesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCommitmentPurchaseAnalysesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListContractualInvestmentSummariesRequestParams = {
    xAmzTarget: XAmzTargetListContractualInvestmentSummaries;
  };

  export class ListContractualInvestmentSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContractualInvestmentSummariesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListContractualInvestmentsRequestParams = {
    xAmzTarget: XAmzTargetListContractualInvestments;
  };

  export class ListContractualInvestmentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContractualInvestmentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListCostAllocationTagBackfillHistoryRequestParams = {
    xAmzTarget: XAmzTargetListCostAllocationTagBackfillHistory;
  };

  export class ListCostAllocationTagBackfillHistoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCostAllocationTagBackfillHistoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListCostCategoryResourceAssociationsRequestParams = {
    xAmzTarget: XAmzTargetListCostCategoryResourceAssociations;
  };

  export class ListCostCategoryResourceAssociationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCostCategoryResourceAssociationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListCustomLineItemVersionsRequestParams = {
    body?: ListCustomLineItemVersionsRequest;
  };

  export class ListCustomLineItemVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomLineItemVersionsError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListCustomLineItemsRequestParams = {
    body?: ListCustomLineItemsRequest;
  };

  export class ListCustomLineItemsError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCustomLineItemsError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListEfficiencyMetricsRequestParams = {
    xAmzTarget: XAmzTargetListEfficiencyMetrics;
  };

  export class ListEfficiencyMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEfficiencyMetricsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListEnrollmentStatusesRequestParams = {
    xAmzTarget: XAmzTargetListEnrollmentStatuses;
  };

  export class ListEnrollmentStatusesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnrollmentStatusesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListEnterpriseSupportLinkedAccountChargesRequestParams = {
    xAmzTarget: XAmzTargetListEnterpriseSupportLinkedAccountCharges;
  };

  export class ListEnterpriseSupportLinkedAccountChargesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEnterpriseSupportLinkedAccountChargesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListExecutionsRequestParams = {
    xAmzTarget: XAmzTargetListExecutions;
  };

  export class ListExecutionsError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExecutionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListInvoiceSummariesRequestParams = {
    xAmzTarget: XAmzTargetListInvoiceSummaries;
  };

  export class ListInvoiceSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInvoiceSummariesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPriceListsRequestParams = {
    xAmzTarget: XAmzTargetListPriceLists;
  };

  export class ListPriceListsError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPriceListsError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListPricingPlansRequestParams = {
    body?: ListPricingPlansRequest;
  };

  export class ListPricingPlansError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPricingPlansError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListPricingPlansAssociatedWithPricingRuleRequestParams = {
    body?: ListPricingPlansAssociatedWithPricingRuleRequest;
  };

  export class ListPricingPlansAssociatedWithPricingRuleError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPricingPlansAssociatedWithPricingRuleError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListPricingRulesRequestParams = {
    body?: ListPricingRulesRequest;
  };

  export class ListPricingRulesError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPricingRulesError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListPricingRulesAssociatedToPricingPlanRequestParams = {
    body?: ListPricingRulesAssociatedToPricingPlanRequest;
  };

  export class ListPricingRulesAssociatedToPricingPlanError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPricingRulesAssociatedToPricingPlanError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListProcurementPortalSuppliersRequestParams = {
    xAmzTarget: XAmzTargetListProcurementPortalSuppliers;
  };

  export class ListProcurementPortalSuppliersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProcurementPortalSuppliersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListProcurementPortalsRequestParams = {
    xAmzTarget: XAmzTargetListProcurementPortals;
  };

  export class ListProcurementPortalsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProcurementPortalsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRecommendationSummariesRequestParams = {
    xAmzTarget: XAmzTargetListRecommendationSummaries;
  };

  export class ListRecommendationSummariesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommendationSummariesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRecommendedActionsRequestParams = {
    xAmzTarget: XAmzTargetListRecommendedActions;
  };

  export class ListRecommendedActionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommendedActionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListResourcesAssociatedToCustomLineItemRequestParams = {
    body?: ListResourcesAssociatedToCustomLineItemRequest;
  };

  export class ListResourcesAssociatedToCustomLineItemError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListResourcesAssociatedToCustomLineItemError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type ListSavingsPlansPurchaseRecommendationGenerationRequestParams = {
    xAmzTarget: XAmzTargetListSavingsPlansPurchaseRecommendationGeneration;
  };

  export class ListSavingsPlansPurchaseRecommendationGenerationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSavingsPlansPurchaseRecommendationGenerationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSupplementalTaxRegistrationsRequestParams = {
    body?: ListSupplementalTaxRegistrationsRequest;
  };

  export class ListSupplementalTaxRegistrationsError extends ApiError {
    declare readonly payload:
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSupplementalTaxRegistrationsError> = [
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type ListTablesRequestParams = {
    xAmzTarget: XAmzTargetListTables;
  };

  export class ListTablesError extends ApiError {
    declare readonly payload:
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTablesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTaxExemptionsRequestParams = {
    body?: ListTaxExemptionsRequest;
  };

  export class ListTaxExemptionsError extends ApiError {
    declare readonly payload:
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTaxExemptionsError> = [
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type ListTaxRegistrationsRequestParams = {
    body?: ListTaxRegistrationsRequest;
  };

  export class ListTaxRegistrationsError extends ApiError {
    declare readonly payload:
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTaxRegistrationsError> = [
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type ProvideAnomalyFeedbackRequestParams = {
    xAmzTarget: XAmzTargetAwsCostExplorerServiceOperationsApi;
  };

  export class ProvideAnomalyFeedbackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ProvideAnomalyFeedbackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutSupplementalTaxRegistrationRequestParams = {
    body?: PutSupplementalTaxRegistrationRequest;
  };

  export class PutSupplementalTaxRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"taxConflictException", TaxConflictException>
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutSupplementalTaxRegistrationError> = [
      { on: 409, kind: "taxConflictException", decode: { kind: "json", schema: taxConflictExceptionSchema } },
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type PutTaxExemptionRequestParams = {
    body?: PutTaxExemptionRequest;
  };

  export class PutTaxExemptionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"attachmentUploadException", AttachmentUploadException>
      | Declared<"caseCreationLimitExceededException", CaseCreationLimitExceededException>
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutTaxExemptionError> = [
      {
        on: 401,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "attachmentUploadException",
        decode: { kind: "json", schema: attachmentUploadExceptionSchema },
      },
      {
        on: 413,
        kind: "caseCreationLimitExceededException",
        decode: { kind: "json", schema: caseCreationLimitExceededExceptionSchema },
      },
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
    ];
  }

  export type PutTaxInheritanceRequest = {
    body?: GetTaxInheritanceResponse;
  };

  export class PutTaxInheritanceError extends ApiError {
    declare readonly payload:
      | Declared<"taxConflictException", TaxConflictException>
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxResourceNotFoundException", TaxResourceNotFoundException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutTaxInheritanceError> = [
      { on: 409, kind: "taxConflictException", decode: { kind: "json", schema: taxConflictExceptionSchema } },
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "taxResourceNotFoundException",
        decode: { kind: "json", schema: taxResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type PutTaxRegistrationRequestParams = {
    body?: PutTaxRegistrationRequest;
  };

  export class PutTaxRegistrationError extends ApiError {
    declare readonly payload:
      | Declared<"taxConflictException", TaxConflictException>
      | Declared<"taxInternalServerException", TaxInternalServerException>
      | Declared<"taxValidationException", TaxValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutTaxRegistrationError> = [
      { on: 409, kind: "taxConflictException", decode: { kind: "json", schema: taxConflictExceptionSchema } },
      {
        on: 500,
        kind: "taxInternalServerException",
        decode: { kind: "json", schema: taxInternalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "taxValidationException",
        decode: { kind: "json", schema: taxValidationExceptionSchema },
      },
    ];
  }

  export type RedeemCreditsRequestParams = {
    xAmzTarget: XAmzTargetRedeemCredits;
  };

  export class RedeemCreditsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RedeemCreditsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ReturnSavingsPlanRequestParams = {
    body?: ReturnSavingsPlanRequest;
  };

  export class ReturnSavingsPlanError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"savingsplansResourceNotFoundException", SavingsplansResourceNotFoundException>
      | Declared<"savingsplansServiceQuotaExceededException", SavingsplansServiceQuotaExceededException>
      | Declared<"savingsplansValidationException", SavingsplansValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReturnSavingsPlanError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "savingsplansResourceNotFoundException",
        decode: { kind: "json", schema: savingsplansResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "savingsplansServiceQuotaExceededException",
        decode: { kind: "json", schema: savingsplansServiceQuotaExceededExceptionSchema },
      },
      {
        on: 400,
        kind: "savingsplansValidationException",
        decode: { kind: "json", schema: savingsplansValidationExceptionSchema },
      },
    ];
  }

  export type SendProcurementPortalValidationRequestParams = {
    xAmzTarget: XAmzTargetSendProcurementPortalValidation;
  };

  export class SendProcurementPortalValidationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendProcurementPortalValidationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartCommitmentPurchaseAnalysisRequestParams = {
    xAmzTarget: XAmzTargetStartCommitmentPurchaseAnalysis;
  };

  export class StartCommitmentPurchaseAnalysisError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartCommitmentPurchaseAnalysisError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type StartCostAllocationTagBackfillRequestParams = {
    xAmzTarget: XAmzTargetStartCostAllocationTagBackfill;
  };

  export class StartCostAllocationTagBackfillError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartCostAllocationTagBackfillError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartSavingsPlansPurchaseRecommendationGenerationRequest = {
    xAmzTarget: XAmzTargetStartSavingsPlansPurchaseRecommendationGeneration;
  };

  export class StartSavingsPlansPurchaseRecommendationGenerationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error402", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartSavingsPlansPurchaseRecommendationGenerationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceRequestParams = {
    /** The Amazon Resource Name (ARN) of the resource to which to add tags. */
    resourceArn: string;
    body?: TagsRequest;
  };

  export class TagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type TagResourceAwsCostExplorerServiceOperationsApiRequest = {
    xAmzTarget: XAmzTargetTagResource;
  };

  export class TagResourceAwsCostExplorerServiceOperationsApiError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceAwsCostExplorerServiceOperationsApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuRequest = {
    body?: TagResourceRequestTagResource;
  };

  export class TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"savingsplansResourceNotFoundException", SavingsplansResourceNotFoundException>
      | Declared<"savingsplansServiceQuotaExceededException", SavingsplansServiceQuotaExceededException>
      | Declared<"savingsplansValidationException", SavingsplansValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<TagResourceAwsCostExplorerServiceOperationsApiVariantRkfzfuError> =
      [
        {
          on: 500,
          kind: "internalServerException",
          decode: { kind: "json", schema: internalServerExceptionSchema },
        },
        {
          on: 404,
          kind: "savingsplansResourceNotFoundException",
          decode: { kind: "json", schema: savingsplansResourceNotFoundExceptionSchema },
        },
        {
          on: 402,
          kind: "savingsplansServiceQuotaExceededException",
          decode: { kind: "json", schema: savingsplansServiceQuotaExceededExceptionSchema },
        },
        {
          on: 400,
          kind: "savingsplansValidationException",
          decode: { kind: "json", schema: savingsplansValidationExceptionSchema },
        },
      ];
  }

  export type UntagResourceRequestParams = {
    /** The Amazon Resource Name (ARN) of the resource to which to delete tags. */
    resourceArn: string;
    /** The tags to delete from the resource as a list of key-value pairs. */
    tagKeys: string[];
  };

  export class UntagResourceError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type UntagResourceAwsCostExplorerServiceOperationsApiRequest = {
    xAmzTarget: XAmzTargetUntagResource;
  };

  export class UntagResourceAwsCostExplorerServiceOperationsApiError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceAwsCostExplorerServiceOperationsApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklRequest = {
    body?: UntagResourceRequestUntagResource;
  };

  export class UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"savingsplansResourceNotFoundException", SavingsplansResourceNotFoundException>
      | Declared<"savingsplansValidationException", SavingsplansValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UntagResourceAwsCostExplorerServiceOperationsApiVariantEinmklError> =
      [
        {
          on: 500,
          kind: "internalServerException",
          decode: { kind: "json", schema: internalServerExceptionSchema },
        },
        {
          on: 404,
          kind: "savingsplansResourceNotFoundException",
          decode: { kind: "json", schema: savingsplansResourceNotFoundExceptionSchema },
        },
        {
          on: 400,
          kind: "savingsplansValidationException",
          decode: { kind: "json", schema: savingsplansValidationExceptionSchema },
        },
      ];
  }

  export type UpdateBillingGroupRequestParams = {
    body?: UpdateBillingGroupRequest;
  };

  export class UpdateBillingGroupError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBillingGroupError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type UpdateBillingPreferencesRequestParams = {
    xAmzTarget: XAmzTargetUpdateBillingPreferences;
  };

  export class UpdateBillingPreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBillingPreferencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateBillingTransferPreferenceRequestParams = {
    /**
     * A unique, case-sensitive identifier that you specify to ensure idempotency of the request.
     * Idempotency ensures that an API request completes no more than one time. With an idempotent
     * request, if the original request completes successfully, any subsequent retries complete
     * successfully without performing any further actions.
     */
    xAmznClientToken?: string;
    body?: UpdateBillingTransferPreferenceRequest;
  };

  export class UpdateBillingTransferPreferenceError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBillingTransferPreferenceError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCostAllocationTagsStatusRequestParams = {
    xAmzTarget: XAmzTargetUpdateCostAllocationTagsStatus;
  };

  export class UpdateCostAllocationTagsStatusApiError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCostAllocationTagsStatusApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateCustomLineItemRequestParams = {
    body?: UpdateCustomLineItemRequest;
  };

  export class UpdateCustomLineItemError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCustomLineItemError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type UpdateEnrollmentStatusRequestParams = {
    xAmzTarget: XAmzTargetUpdateEnrollmentStatus;
  };

  export class UpdateEnrollmentStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEnrollmentStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePreferencesRequestParams = {
    xAmzTarget: XAmzTargetUpdatePreferences;
  };

  export class UpdatePreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePreferencesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdatePricingPlanRequestParams = {
    body?: UpdatePricingPlanRequest;
  };

  export class UpdatePricingPlanError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePricingPlanError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type UpdatePricingRuleRequestParams = {
    body?: UpdatePricingRuleRequest;
  };

  export class UpdatePricingRuleError extends ApiError {
    declare readonly payload:
      | Declared<"billingconductorAccessDeniedException", BillingconductorAccessDeniedException>
      | Declared<"billingconductorConflictException", BillingconductorConflictException>
      | Declared<"billingconductorInternalServerException", BillingconductorInternalServerException>
      | Declared<"billingconductorResourceNotFoundException", BillingconductorResourceNotFoundException>
      | Declared<"billingconductorThrottlingException", BillingconductorThrottlingException>
      | Declared<"billingconductorValidationException", BillingconductorValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePricingRuleError> = [
      {
        on: 403,
        kind: "billingconductorAccessDeniedException",
        decode: { kind: "json", schema: billingconductorAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "billingconductorConflictException",
        decode: { kind: "json", schema: billingconductorConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "billingconductorInternalServerException",
        decode: { kind: "json", schema: billingconductorInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "billingconductorResourceNotFoundException",
        decode: { kind: "json", schema: billingconductorResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "billingconductorThrottlingException",
        decode: { kind: "json", schema: billingconductorThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "billingconductorValidationException",
        decode: { kind: "json", schema: billingconductorValidationExceptionSchema },
      },
    ];
  }

  export type UpdateProcurementPortalPreferenceStatusRequestParams = {
    xAmzTarget: XAmzTargetUpdateProcurementPortalPreferenceStatus;
  };

  export class UpdateProcurementPortalPreferenceStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateProcurementPortalPreferenceStatusError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpgradeAccountPlanRequestParams = {
    xAmzTarget: XAmzTargetUpgradeAccountPlan;
  };

  export class UpgradeAccountPlanError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpgradeAccountPlanError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type VerifyProcurementPortalValidationRequestParams = {
    xAmzTarget: XAmzTargetVerifyProcurementPortalValidation;
  };

  export class VerifyProcurementPortalValidationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<VerifyProcurementPortalValidationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
