import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi = {
  AwsbcmPricingCalculatorBatchCreateBillScenarioCommitmentModification:
    "AWSBCMPricingCalculator.BatchCreateBillScenarioCommitmentModification",
} as const;
export type XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi =
  | (typeof XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi)[keyof typeof XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi>(
    XAmzTargetAwsCostExplorerServiceBillScenarioCommitmentModificationApi,
  );
