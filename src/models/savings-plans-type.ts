import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Savings Plans type. */
export const SavingsPlansType = {
  ComputeSp: "COMPUTE_SP",
  Ec2InstanceSp: "EC2_INSTANCE_SP",
  SagemakerSp: "SAGEMAKER_SP",
  DatabaseSp: "DATABASE_SP",
} as const;
export type SavingsPlansType = (typeof SavingsPlansType)[keyof typeof SavingsPlansType] | (string & {});

export const savingsPlansTypeSchema: EnumSchema<SavingsPlansType> =
  s.enumOf<SavingsPlansType>(SavingsPlansType);
