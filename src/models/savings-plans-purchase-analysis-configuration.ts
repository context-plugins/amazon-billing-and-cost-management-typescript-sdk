import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountScopeSchema, type AccountScope } from "./account-scope.js";
import { analysisTypeSchema, type AnalysisType } from "./analysis-type.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { savingsPlansSchema, type SavingsPlans } from "./savings-plans.js";

export type SavingsPlansPurchaseAnalysisConfiguration = {
  /** The account scope that you want your analysis for. */
  accountScope?: AccountScope;
  /** The account that the analysis is for. */
  accountId?: string;
  /** The type of analysis. */
  analysisType: AnalysisType;
  /** Savings Plans to include in the analysis. */
  savingsPlansToAdd: SavingsPlans[];
  /** Savings Plans to exclude from the analysis. */
  savingsPlansToExclude?: string[];
  lookBackTimePeriod: DateInterval;
  /**
   * Specifies the target Savings Plans coverage as a percentage from 10 to 100. This field is
   * required when AnalysisType is TARGET_AVERAGE_COVERAGE. It defines the target average hourly
   * coverage that the recommended Savings Plans commitment should achieve over the lookback period.
   */
  savingsPlansTargetCoverage?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansPurchaseAnalysisConfigurationSchema: Schema<SavingsPlansPurchaseAnalysisConfiguration> =
  s.object<SavingsPlansPurchaseAnalysisConfiguration>(
    {
      accountScope: s.optional(s.lazy(() => accountScopeSchema)),
      accountId: s.optional(s.string()),
      analysisType: analysisTypeSchema,
      savingsPlansToAdd: s.array(s.lazy(() => savingsPlansSchema)),
      savingsPlansToExclude: s.optional(s.array(s.string())),
      lookBackTimePeriod: dateIntervalSchema,
      savingsPlansTargetCoverage: s.optional(s.int()),
      _keysMap: {
        accountScope: "AccountScope",
        accountId: "AccountId",
        analysisType: "AnalysisType",
        savingsPlansToAdd: "SavingsPlansToAdd",
        savingsPlansToExclude: "SavingsPlansToExclude",
        lookBackTimePeriod: "LookBackTimePeriod",
        savingsPlansTargetCoverage: "SavingsPlansTargetCoverage",
      },
    },
    { additionalProperties: s.json() },
  );
