import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The requested Savings Plan recommendation type. */
export const SavingsPlansTypeRecommendationDetailData = {
  ComputeSp: "COMPUTE_SP",
  Ec2InstanceSp: "EC2_INSTANCE_SP",
  SagemakerSp: "SAGEMAKER_SP",
  DatabaseSp: "DATABASE_SP",
} as const;
export type SavingsPlansTypeRecommendationDetailData =
  | (typeof SavingsPlansTypeRecommendationDetailData)[keyof typeof SavingsPlansTypeRecommendationDetailData]
  | (string & {});

export const savingsPlansTypeRecommendationDetailDataSchema: EnumSchema<SavingsPlansTypeRecommendationDetailData> =
  s.enumOf<SavingsPlansTypeRecommendationDetailData>(SavingsPlansTypeRecommendationDetailData);
