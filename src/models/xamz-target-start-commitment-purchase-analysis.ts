import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartCommitmentPurchaseAnalysis = {
  AwsInsightsIndexServiceStartCommitmentPurchaseAnalysis:
    "AWSInsightsIndexService.StartCommitmentPurchaseAnalysis",
} as const;
export type XAmzTargetStartCommitmentPurchaseAnalysis =
  | (typeof XAmzTargetStartCommitmentPurchaseAnalysis)[keyof typeof XAmzTargetStartCommitmentPurchaseAnalysis]
  | (string & {});

export const xAmzTargetStartCommitmentPurchaseAnalysisSchema: EnumSchema<XAmzTargetStartCommitmentPurchaseAnalysis> =
  s.enumOf<XAmzTargetStartCommitmentPurchaseAnalysis>(XAmzTargetStartCommitmentPurchaseAnalysis);
