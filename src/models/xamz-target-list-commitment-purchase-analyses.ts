import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCommitmentPurchaseAnalyses = {
  AwsInsightsIndexServiceListCommitmentPurchaseAnalyses:
    "AWSInsightsIndexService.ListCommitmentPurchaseAnalyses",
} as const;
export type XAmzTargetListCommitmentPurchaseAnalyses =
  | (typeof XAmzTargetListCommitmentPurchaseAnalyses)[keyof typeof XAmzTargetListCommitmentPurchaseAnalyses]
  | (string & {});

export const xAmzTargetListCommitmentPurchaseAnalysesSchema: EnumSchema<XAmzTargetListCommitmentPurchaseAnalyses> =
  s.enumOf<XAmzTargetListCommitmentPurchaseAnalyses>(XAmzTargetListCommitmentPurchaseAnalyses);
