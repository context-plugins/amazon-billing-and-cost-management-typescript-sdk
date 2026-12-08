import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of analysis. */
export const AnalysisType = {
  MaxSavings: "MAX_SAVINGS",
  CustomCommitment: "CUSTOM_COMMITMENT",
  TargetAverageCoverage: "TARGET_AVERAGE_COVERAGE",
} as const;
export type AnalysisType = (typeof AnalysisType)[keyof typeof AnalysisType] | (string & {});

export const analysisTypeSchema: EnumSchema<AnalysisType> = s.enumOf<AnalysisType>(AnalysisType);
