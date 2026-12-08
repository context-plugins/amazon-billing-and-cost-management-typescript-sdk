import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Savings Plans recommendation type that's requested. */
export const SavingsPlansTypeAwsCostExplorerServiceRecommendationsApi = {
  ComputeSp: "COMPUTE_SP",
  Ec2InstanceSp: "EC2_INSTANCE_SP",
  SagemakerSp: "SAGEMAKER_SP",
  DatabaseSp: "DATABASE_SP",
} as const;
export type SavingsPlansTypeAwsCostExplorerServiceRecommendationsApi =
  | (typeof SavingsPlansTypeAwsCostExplorerServiceRecommendationsApi)[keyof typeof SavingsPlansTypeAwsCostExplorerServiceRecommendationsApi]
  | (string & {});

export const savingsPlansTypeAwsCostExplorerServiceRecommendationsApiSchema: EnumSchema<SavingsPlansTypeAwsCostExplorerServiceRecommendationsApi> =
  s.enumOf<SavingsPlansTypeAwsCostExplorerServiceRecommendationsApi>(
    SavingsPlansTypeAwsCostExplorerServiceRecommendationsApi,
  );
