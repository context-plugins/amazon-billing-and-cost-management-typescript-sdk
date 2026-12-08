import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  milestoneBasedInvestmentSchema,
  type MilestoneBasedInvestment,
} from "./milestone-based-investment.js";
import { outcomeBasedInvestmentSchema, type OutcomeBasedInvestment } from "./outcome-based-investment.js";

/** Exactly one member is set. */
export type Investment = {
  milestoneBasedInvestment?: MilestoneBasedInvestment;
  outcomeBasedInvestment?: OutcomeBasedInvestment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const investmentSchema: Schema<Investment> = s.object<Investment>(
  {
    milestoneBasedInvestment: s.optional(s.lazy(() => milestoneBasedInvestmentSchema)),
    outcomeBasedInvestment: s.optional(s.lazy(() => outcomeBasedInvestmentSchema)),
  },
  { additionalProperties: s.json() },
);
