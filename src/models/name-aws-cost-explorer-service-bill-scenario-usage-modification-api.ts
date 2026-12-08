import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the filter attribute. */
export const NameAwsCostExplorerServiceBillScenarioUsageModificationApi = {
  UsageAccountId: "USAGE_ACCOUNT_ID",
  ServiceCode: "SERVICE_CODE",
  UsageType: "USAGE_TYPE",
  Operation: "OPERATION",
  Location: "LOCATION",
  UsageGroup: "USAGE_GROUP",
  HistoricalUsageAccountId: "HISTORICAL_USAGE_ACCOUNT_ID",
  HistoricalServiceCode: "HISTORICAL_SERVICE_CODE",
  HistoricalUsageType: "HISTORICAL_USAGE_TYPE",
  HistoricalOperation: "HISTORICAL_OPERATION",
  HistoricalLocation: "HISTORICAL_LOCATION",
} as const;
export type NameAwsCostExplorerServiceBillScenarioUsageModificationApi =
  | (typeof NameAwsCostExplorerServiceBillScenarioUsageModificationApi)[keyof typeof NameAwsCostExplorerServiceBillScenarioUsageModificationApi]
  | (string & {});

export const nameAwsCostExplorerServiceBillScenarioUsageModificationApiSchema: EnumSchema<NameAwsCostExplorerServiceBillScenarioUsageModificationApi> =
  s.enumOf<NameAwsCostExplorerServiceBillScenarioUsageModificationApi>(
    NameAwsCostExplorerServiceBillScenarioUsageModificationApi,
  );
