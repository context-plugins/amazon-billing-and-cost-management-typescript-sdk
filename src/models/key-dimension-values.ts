import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The names of the metadata types that you can use to filter and group your results. For example,
 * AZ returns a list of Availability Zones. Not all dimensions are supported in each API. Refer to
 * the documentation for each specific API to see what is supported. LINKED_ACCOUNT_NAME and
 * SERVICE_CODE can only be used in CostCategoryRule. ANOMALY_TOTAL_IMPACT_ABSOLUTE and
 * ANOMALY_TOTAL_IMPACT_PERCENTAGE can only be used in AnomalySubscriptions. Use PRODUCT_ATTRIBUTE
 * only as the Dimension in GetDimensionValues. To filter or group by product attributes, use the
 * ProductAttributes field of Expression or t
 */
export const KeyDimensionValues = {
  Az: "AZ",
  InstanceType: "INSTANCE_TYPE",
  LinkedAccount: "LINKED_ACCOUNT",
  PayerAccount: "PAYER_ACCOUNT",
  LinkedAccountName: "LINKED_ACCOUNT_NAME",
  Operation: "OPERATION",
  PurchaseType: "PURCHASE_TYPE",
  Region: "REGION",
  Service: "SERVICE",
  ServiceCode: "SERVICE_CODE",
  UsageType: "USAGE_TYPE",
  UsageTypeGroup: "USAGE_TYPE_GROUP",
  RecordType: "RECORD_TYPE",
  OperatingSystem: "OPERATING_SYSTEM",
  Tenancy: "TENANCY",
  Scope: "SCOPE",
  Platform: "PLATFORM",
  SubscriptionId: "SUBSCRIPTION_ID",
  LegalEntityName: "LEGAL_ENTITY_NAME",
  DeploymentOption: "DEPLOYMENT_OPTION",
  DatabaseEngine: "DATABASE_ENGINE",
  CacheEngine: "CACHE_ENGINE",
  InstanceTypeFamily: "INSTANCE_TYPE_FAMILY",
  BillingEntity: "BILLING_ENTITY",
  ReservationId: "RESERVATION_ID",
  ResourceId: "RESOURCE_ID",
  RightsizingType: "RIGHTSIZING_TYPE",
  SavingsPlansType: "SAVINGS_PLANS_TYPE",
  SavingsPlanArn: "SAVINGS_PLAN_ARN",
  PaymentOption: "PAYMENT_OPTION",
  AgreementEndDateTimeAfter: "AGREEMENT_END_DATE_TIME_AFTER",
  AgreementEndDateTimeBefore: "AGREEMENT_END_DATE_TIME_BEFORE",
  InvoicingEntity: "INVOICING_ENTITY",
  AnomalyTotalImpactAbsolute: "ANOMALY_TOTAL_IMPACT_ABSOLUTE",
  AnomalyTotalImpactPercentage: "ANOMALY_TOTAL_IMPACT_PERCENTAGE",
  ProductAttribute: "PRODUCT_ATTRIBUTE",
} as const;
export type KeyDimensionValues = (typeof KeyDimensionValues)[keyof typeof KeyDimensionValues] | (string & {});

export const keyDimensionValuesSchema: EnumSchema<KeyDimensionValues> =
  s.enumOf<KeyDimensionValues>(KeyDimensionValues);
