import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  savingsPlansPurchaseAnalysisDetailsSchema,
  type SavingsPlansPurchaseAnalysisDetails,
} from "./savings-plans-purchase-analysis-details.js";

export type AnalysisDetails = {
  savingsPlansPurchaseAnalysisDetails?: SavingsPlansPurchaseAnalysisDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisDetailsSchema: Schema<AnalysisDetails> = s.object<AnalysisDetails>(
  {
    savingsPlansPurchaseAnalysisDetails: s.optional(s.lazy(() => savingsPlansPurchaseAnalysisDetailsSchema)),
    _keysMap: {
      savingsPlansPurchaseAnalysisDetails: "SavingsPlansPurchaseAnalysisDetails",
    },
  },
  { additionalProperties: s.json() },
);
