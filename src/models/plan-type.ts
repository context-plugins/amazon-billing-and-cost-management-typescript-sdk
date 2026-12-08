import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The plan type. */
export const PlanType = {
  Compute: "Compute",
  Ec2Instance: "EC2Instance",
  SageMaker: "SageMaker",
  Database: "Database",
} as const;
export type PlanType = (typeof PlanType)[keyof typeof PlanType] | (string & {});

export const planTypeSchema: EnumSchema<PlanType> = s.enumOf<PlanType>(PlanType);
