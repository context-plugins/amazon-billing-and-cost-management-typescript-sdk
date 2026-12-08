import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bcmDashboardsExpressionSchema, type BcmDashboardsExpression } from "./bcm-dashboards-expression.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import {
  granularityVariantNcdnftSchema,
  type GranularityVariantNcdnft,
} from "./granularity-variant-ncdnft.js";

export type SavingsPlansUtilizationQuery = {
  timeRange: DateTimeRange;
  /** The time granularity of the retrieved data: HOURLY, DAILY, or MONTHLY. */
  granularity?: GranularityVariantNcdnft;
  filter?: BcmDashboardsExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansUtilizationQuerySchema: Schema<SavingsPlansUtilizationQuery> =
  s.object<SavingsPlansUtilizationQuery>(
    {
      timeRange: dateTimeRangeSchema,
      granularity: s.optional(s.lazy(() => granularityVariantNcdnftSchema)),
      filter: s.optional(s.lazy(() => bcmDashboardsExpressionSchema)),
    },
    { additionalProperties: s.json() },
  );
