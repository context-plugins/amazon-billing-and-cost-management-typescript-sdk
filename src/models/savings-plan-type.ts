import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The plan type. */
export const SavingsPlanType = {
  Compute: "Compute",
  Ec2Instance: "EC2Instance",
  SageMaker: "SageMaker",
  Database: "Database",
} as const;
export type SavingsPlanType = (typeof SavingsPlanType)[keyof typeof SavingsPlanType] | (string & {});

export const savingsPlanTypeSchema: EnumSchema<SavingsPlanType> = s.enumOf<SavingsPlanType>(SavingsPlanType);
