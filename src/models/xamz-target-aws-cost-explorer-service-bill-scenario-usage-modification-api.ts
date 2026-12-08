import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi = {
  AwsbcmPricingCalculatorBatchCreateBillScenarioUsageModification:
    "AWSBCMPricingCalculator.BatchCreateBillScenarioUsageModification",
} as const;
export type XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi =
  | (typeof XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi)[keyof typeof XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi>(
    XAmzTargetAwsCostExplorerServiceBillScenarioUsageModificationApi,
  );
