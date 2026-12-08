import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  savingsPlansAmortizedCommitmentSchema,
  type SavingsPlansAmortizedCommitment,
} from "./savings-plans-amortized-commitment.js";
import { savingsPlansSavingsSchema, type SavingsPlansSavings } from "./savings-plans-savings.js";
import { savingsPlansUtilizationSchema, type SavingsPlansUtilization } from "./savings-plans-utilization.js";

export type SavingsPlansUtilizationAggregates = {
  utilization: SavingsPlansUtilization;
  savings?: SavingsPlansSavings;
  amortizedCommitment?: SavingsPlansAmortizedCommitment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansUtilizationAggregatesSchema: Schema<SavingsPlansUtilizationAggregates> =
  s.object<SavingsPlansUtilizationAggregates>(
    {
      utilization: savingsPlansUtilizationSchema,
      savings: s.optional(s.lazy(() => savingsPlansSavingsSchema)),
      amortizedCommitment: s.optional(s.lazy(() => savingsPlansAmortizedCommitmentSchema)),
      _keysMap: {
        utilization: "Utilization",
        savings: "Savings",
        amortizedCommitment: "AmortizedCommitment",
      },
    },
    { additionalProperties: s.json() },
  );
