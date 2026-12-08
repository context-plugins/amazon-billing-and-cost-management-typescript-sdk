import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the analysis. */
export const AnalysisStatus = {
  Succeeded: "SUCCEEDED",
  Processing: "PROCESSING",
  Failed: "FAILED",
} as const;
export type AnalysisStatus = (typeof AnalysisStatus)[keyof typeof AnalysisStatus] | (string & {});

export const analysisStatusSchema: EnumSchema<AnalysisStatus> = s.enumOf<AnalysisStatus>(AnalysisStatus);
