import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import {
  savingsPlansAmortizedCommitmentSchema,
  type SavingsPlansAmortizedCommitment,
} from "./savings-plans-amortized-commitment.js";
import { savingsPlansSavingsSchema, type SavingsPlansSavings } from "./savings-plans-savings.js";
import { savingsPlansUtilizationSchema, type SavingsPlansUtilization } from "./savings-plans-utilization.js";

export type SavingsPlansUtilizationByTime = {
  timePeriod: DateInterval;
  utilization: SavingsPlansUtilization;
  savings?: SavingsPlansSavings;
  amortizedCommitment?: SavingsPlansAmortizedCommitment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansUtilizationByTimeSchema: Schema<SavingsPlansUtilizationByTime> =
  s.object<SavingsPlansUtilizationByTime>(
    {
      timePeriod: dateIntervalSchema,
      utilization: savingsPlansUtilizationSchema,
      savings: s.optional(s.lazy(() => savingsPlansSavingsSchema)),
      amortizedCommitment: s.optional(s.lazy(() => savingsPlansAmortizedCommitmentSchema)),
      _keysMap: {
        timePeriod: "TimePeriod",
        utilization: "Utilization",
        savings: "Savings",
        amortizedCommitment: "AmortizedCommitment",
      },
    },
    { additionalProperties: s.json() },
  );
