import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the dimension. Each Dimension is available for a different Context. For more
 * information, see Context. LINK_ACCOUNT_NAME and SERVICE_CODE can only be used in
 * CostCategoryRule. PRODUCT_ATTRIBUTE returns the product attribute keys that are available for
 * your costs of supported services, or the values of the key that you specify in DimensionKey.
 * PRODUCT_ATTRIBUTE is supported only in the COST_AND_USAGE context.
 */
export const Dimension = {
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
export type Dimension = (typeof Dimension)[keyof typeof Dimension] | (string & {});

export const dimensionSchema: EnumSchema<Dimension> = s.enumOf<Dimension>(Dimension);
