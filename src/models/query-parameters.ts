import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costAndUsageQuerySchema, type CostAndUsageQuery } from "./cost-and-usage-query.js";
import {
  reservationCoverageQuerySchema,
  type ReservationCoverageQuery,
} from "./reservation-coverage-query.js";
import {
  reservationUtilizationQuerySchema,
  type ReservationUtilizationQuery,
} from "./reservation-utilization-query.js";
import {
  savingsPlansCoverageQuerySchema,
  type SavingsPlansCoverageQuery,
} from "./savings-plans-coverage-query.js";
import {
  savingsPlansUtilizationQuerySchema,
  type SavingsPlansUtilizationQuery,
} from "./savings-plans-utilization-query.js";

/** Exactly one member is set. */
export type QueryParameters = {
  costAndUsage?: CostAndUsageQuery;
  savingsPlansCoverage?: SavingsPlansCoverageQuery;
  savingsPlansUtilization?: SavingsPlansUtilizationQuery;
  reservationCoverage?: ReservationCoverageQuery;
  reservationUtilization?: ReservationUtilizationQuery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryParametersSchema: Schema<QueryParameters> = s.object<QueryParameters>(
  {
    costAndUsage: s.optional(s.lazy(() => costAndUsageQuerySchema)),
    savingsPlansCoverage: s.optional(s.lazy(() => savingsPlansCoverageQuerySchema)),
    savingsPlansUtilization: s.optional(s.lazy(() => savingsPlansUtilizationQuerySchema)),
    reservationCoverage: s.optional(s.lazy(() => reservationCoverageQuerySchema)),
    reservationUtilization: s.optional(s.lazy(() => reservationUtilizationQuerySchema)),
  },
  { additionalProperties: s.json() },
);
