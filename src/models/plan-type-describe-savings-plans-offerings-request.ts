import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PlanTypeDescribeSavingsPlansOfferingsRequest = {
  Compute: "Compute",
  Ec2Instance: "EC2Instance",
  SageMaker: "SageMaker",
  Database: "Database",
} as const;
export type PlanTypeDescribeSavingsPlansOfferingsRequest =
  | (typeof PlanTypeDescribeSavingsPlansOfferingsRequest)[keyof typeof PlanTypeDescribeSavingsPlansOfferingsRequest]
  | (string & {});

export const planTypeDescribeSavingsPlansOfferingsRequestSchema: EnumSchema<PlanTypeDescribeSavingsPlansOfferingsRequest> =
  s.enumOf<PlanTypeDescribeSavingsPlansOfferingsRequest>(PlanTypeDescribeSavingsPlansOfferingsRequest);
