import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the filter attribute. */
export const NameAwsCostExplorerServiceBillScenarioApi = {
  Status: "STATUS",
  Name: "NAME",
  GroupSharingPreference: "GROUP_SHARING_PREFERENCE",
  CostCategoryArn: "COST_CATEGORY_ARN",
} as const;
export type NameAwsCostExplorerServiceBillScenarioApi =
  | (typeof NameAwsCostExplorerServiceBillScenarioApi)[keyof typeof NameAwsCostExplorerServiceBillScenarioApi]
  | (string & {});

export const nameAwsCostExplorerServiceBillScenarioApiSchema: EnumSchema<NameAwsCostExplorerServiceBillScenarioApi> =
  s.enumOf<NameAwsCostExplorerServiceBillScenarioApi>(NameAwsCostExplorerServiceBillScenarioApi);
