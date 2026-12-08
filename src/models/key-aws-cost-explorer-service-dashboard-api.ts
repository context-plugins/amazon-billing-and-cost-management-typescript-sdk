import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The key of the dimension to filter on (for example, SERVICE, USAGE_TYPE, or OPERATION). */
export const KeyAwsCostExplorerServiceDashboardApi = {
  Az: "AZ",
  InstanceType: "INSTANCE_TYPE",
  LinkedAccount: "LINKED_ACCOUNT",
  Operation: "OPERATION",
  PurchaseType: "PURCHASE_TYPE",
  Region: "REGION",
  Service: "SERVICE",
  UsageType: "USAGE_TYPE",
  UsageTypeGroup: "USAGE_TYPE_GROUP",
  RecordType: "RECORD_TYPE",
  ResourceId: "RESOURCE_ID",
  SubscriptionId: "SUBSCRIPTION_ID",
  TagKey: "TAG_KEY",
  OperatingSystem: "OPERATING_SYSTEM",
  Tenancy: "TENANCY",
  BillingEntity: "BILLING_ENTITY",
  ReservationId: "RESERVATION_ID",
  CostCategoryName: "COST_CATEGORY_NAME",
  DatabaseEngine: "DATABASE_ENGINE",
  LegalEntityName: "LEGAL_ENTITY_NAME",
  SavingsPlansType: "SAVINGS_PLANS_TYPE",
  InstanceTypeFamily: "INSTANCE_TYPE_FAMILY",
  CacheEngine: "CACHE_ENGINE",
  DeploymentOption: "DEPLOYMENT_OPTION",
  Scope: "SCOPE",
  Platform: "PLATFORM",
} as const;
export type KeyAwsCostExplorerServiceDashboardApi =
  | (typeof KeyAwsCostExplorerServiceDashboardApi)[keyof typeof KeyAwsCostExplorerServiceDashboardApi]
  | (string & {});

export const keyAwsCostExplorerServiceDashboardApiSchema: EnumSchema<KeyAwsCostExplorerServiceDashboardApi> =
  s.enumOf<KeyAwsCostExplorerServiceDashboardApi>(KeyAwsCostExplorerServiceDashboardApi);
