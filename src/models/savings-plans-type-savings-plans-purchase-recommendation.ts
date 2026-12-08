import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The requested Savings Plans recommendation type. */
export const SavingsPlansTypeSavingsPlansPurchaseRecommendation = {
  ComputeSp: "COMPUTE_SP",
  Ec2InstanceSp: "EC2_INSTANCE_SP",
  SagemakerSp: "SAGEMAKER_SP",
  DatabaseSp: "DATABASE_SP",
} as const;
export type SavingsPlansTypeSavingsPlansPurchaseRecommendation =
  | (typeof SavingsPlansTypeSavingsPlansPurchaseRecommendation)[keyof typeof SavingsPlansTypeSavingsPlansPurchaseRecommendation]
  | (string & {});

export const savingsPlansTypeSavingsPlansPurchaseRecommendationSchema: EnumSchema<SavingsPlansTypeSavingsPlansPurchaseRecommendation> =
  s.enumOf<SavingsPlansTypeSavingsPlansPurchaseRecommendation>(
    SavingsPlansTypeSavingsPlansPurchaseRecommendation,
  );
