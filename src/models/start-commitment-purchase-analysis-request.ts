import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  commitmentPurchaseAnalysisConfigurationSchema,
  type CommitmentPurchaseAnalysisConfiguration,
} from "./commitment-purchase-analysis-configuration.js";

export type StartCommitmentPurchaseAnalysisRequest = {
  commitmentPurchaseAnalysisConfiguration: CommitmentPurchaseAnalysisConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCommitmentPurchaseAnalysisRequestSchema: Schema<StartCommitmentPurchaseAnalysisRequest> =
  s.object<StartCommitmentPurchaseAnalysisRequest>(
    {
      commitmentPurchaseAnalysisConfiguration: commitmentPurchaseAnalysisConfigurationSchema,
      _keysMap: {
        commitmentPurchaseAnalysisConfiguration: "CommitmentPurchaseAnalysisConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
