import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  savingsPlansPurchaseAnalysisConfigurationSchema,
  type SavingsPlansPurchaseAnalysisConfiguration,
} from "./savings-plans-purchase-analysis-configuration.js";

export type CommitmentPurchaseAnalysisConfiguration = {
  savingsPlansPurchaseAnalysisConfiguration?: SavingsPlansPurchaseAnalysisConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commitmentPurchaseAnalysisConfigurationSchema: Schema<CommitmentPurchaseAnalysisConfiguration> =
  s.object<CommitmentPurchaseAnalysisConfiguration>(
    {
      savingsPlansPurchaseAnalysisConfiguration: s.optional(
        s.lazy(() => savingsPlansPurchaseAnalysisConfigurationSchema),
      ),
      _keysMap: {
        savingsPlansPurchaseAnalysisConfiguration: "SavingsPlansPurchaseAnalysisConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
