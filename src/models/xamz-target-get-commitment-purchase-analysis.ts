import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCommitmentPurchaseAnalysis = {
  AwsInsightsIndexServiceGetCommitmentPurchaseAnalysis:
    "AWSInsightsIndexService.GetCommitmentPurchaseAnalysis",
} as const;
export type XAmzTargetGetCommitmentPurchaseAnalysis =
  | (typeof XAmzTargetGetCommitmentPurchaseAnalysis)[keyof typeof XAmzTargetGetCommitmentPurchaseAnalysis]
  | (string & {});

export const xAmzTargetGetCommitmentPurchaseAnalysisSchema: EnumSchema<XAmzTargetGetCommitmentPurchaseAnalysis> =
  s.enumOf<XAmzTargetGetCommitmentPurchaseAnalysis>(XAmzTargetGetCommitmentPurchaseAnalysis);
