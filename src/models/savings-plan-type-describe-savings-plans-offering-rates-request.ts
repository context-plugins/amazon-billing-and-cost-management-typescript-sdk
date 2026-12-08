import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SavingsPlanTypeDescribeSavingsPlansOfferingRatesRequest = {
  Compute: "Compute",
  Ec2Instance: "EC2Instance",
  SageMaker: "SageMaker",
  Database: "Database",
} as const;
export type SavingsPlanTypeDescribeSavingsPlansOfferingRatesRequest =
  | (typeof SavingsPlanTypeDescribeSavingsPlansOfferingRatesRequest)[keyof typeof SavingsPlanTypeDescribeSavingsPlansOfferingRatesRequest]
  | (string & {});

export const savingsPlanTypeDescribeSavingsPlansOfferingRatesRequestSchema: EnumSchema<SavingsPlanTypeDescribeSavingsPlansOfferingRatesRequest> =
  s.enumOf<SavingsPlanTypeDescribeSavingsPlansOfferingRatesRequest>(
    SavingsPlanTypeDescribeSavingsPlansOfferingRatesRequest,
  );
