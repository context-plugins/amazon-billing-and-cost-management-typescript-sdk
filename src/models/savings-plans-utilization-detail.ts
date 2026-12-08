import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  savingsPlansAmortizedCommitmentSchema,
  type SavingsPlansAmortizedCommitment,
} from "./savings-plans-amortized-commitment.js";
import { savingsPlansSavingsSchema, type SavingsPlansSavings } from "./savings-plans-savings.js";
import { savingsPlansUtilizationSchema, type SavingsPlansUtilization } from "./savings-plans-utilization.js";

export type SavingsPlansUtilizationDetail = {
  /** The unique Amazon Resource Name (ARN) for a particular Savings Plan. */
  savingsPlanArn?: string;
  /** The attribute that applies to a specific Dimension. */
  attributes?: Record<string, string>;
  utilization?: SavingsPlansUtilization;
  savings?: SavingsPlansSavings;
  amortizedCommitment?: SavingsPlansAmortizedCommitment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansUtilizationDetailSchema: Schema<SavingsPlansUtilizationDetail> =
  s.object<SavingsPlansUtilizationDetail>(
    {
      savingsPlanArn: s.optional(s.string()),
      attributes: s.optional(s.record(s.string(), s.string())),
      utilization: s.optional(s.lazy(() => savingsPlansUtilizationSchema)),
      savings: s.optional(s.lazy(() => savingsPlansSavingsSchema)),
      amortizedCommitment: s.optional(s.lazy(() => savingsPlansAmortizedCommitmentSchema)),
      _keysMap: {
        savingsPlanArn: "SavingsPlanArn",
        attributes: "Attributes",
        utilization: "Utilization",
        savings: "Savings",
        amortizedCommitment: "AmortizedCommitment",
      },
    },
    { additionalProperties: s.json() },
  );
