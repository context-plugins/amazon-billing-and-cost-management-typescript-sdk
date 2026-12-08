import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the dimension that you want to filter on. */
export const KeyAwsCostExplorerServiceBudgetsApi = {
  Az: "AZ",
  InstanceType: "INSTANCE_TYPE",
  LinkedAccount: "LINKED_ACCOUNT",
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
  InvoicingEntity: "INVOICING_ENTITY",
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
  ReservationModified: "RESERVATION_MODIFIED",
  TagKey: "TAG_KEY",
  CostCategoryName: "COST_CATEGORY_NAME",
} as const;
export type KeyAwsCostExplorerServiceBudgetsApi =
  | (typeof KeyAwsCostExplorerServiceBudgetsApi)[keyof typeof KeyAwsCostExplorerServiceBudgetsApi]
  | (string & {});

export const keyAwsCostExplorerServiceBudgetsApiSchema: EnumSchema<KeyAwsCostExplorerServiceBudgetsApi> =
  s.enumOf<KeyAwsCostExplorerServiceBudgetsApi>(KeyAwsCostExplorerServiceBudgetsApi);
