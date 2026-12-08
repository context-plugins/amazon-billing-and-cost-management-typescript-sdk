import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bcmDashboardsExpressionSchema, type BcmDashboardsExpression } from "./bcm-dashboards-expression.js";
import {
  bcmDashboardsGroupDefinitionSchema,
  type BcmDashboardsGroupDefinition,
} from "./bcm-dashboards-group-definition.js";
import { dateTimeRangeSchema, type DateTimeRange } from "./date-time-range.js";
import {
  granularityVariantNcdnftSchema,
  type GranularityVariantNcdnft,
} from "./granularity-variant-ncdnft.js";

export type ReservationUtilizationQuery = {
  timeRange: DateTimeRange;
  /**
   * Specifies how to group the Reserved Instance utilization data, such as by service, Region, or
   * instance type.
   */
  groupBy?: BcmDashboardsGroupDefinition[];
  /** The time granularity of the retrieved data: HOURLY, DAILY, or MONTHLY. */
  granularity?: GranularityVariantNcdnft;
  filter?: BcmDashboardsExpression;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationUtilizationQuerySchema: Schema<ReservationUtilizationQuery> =
  s.object<ReservationUtilizationQuery>(
    {
      timeRange: dateTimeRangeSchema,
      groupBy: s.optional(s.array(s.lazy(() => bcmDashboardsGroupDefinitionSchema))),
      granularity: s.optional(s.lazy(() => granularityVariantNcdnftSchema)),
      filter: s.optional(s.lazy(() => bcmDashboardsExpressionSchema)),
    },
    { additionalProperties: s.json() },
  );
