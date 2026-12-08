import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  granularityGetSavingsPlansUtilizationRequestSchema,
  type GranularityGetSavingsPlansUtilizationRequest,
} from "./granularity-get-savings-plans-utilization-request.js";
import { sortDefinitionSchema, type SortDefinition } from "./sort-definition.js";

export type GetSavingsPlansUtilizationRequest = {
  timePeriod: DateInterval;
  /**
   * The granularity of the Amazon Web Services utillization data for your Savings Plans. The
   * GetSavingsPlansUtilization operation supports only DAILY and MONTHLY granularities.
   */
  granularity?: GranularityGetSavingsPlansUtilizationRequest;
  filter?: Expression;
  sortBy?: SortDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSavingsPlansUtilizationRequestSchema: Schema<GetSavingsPlansUtilizationRequest> =
  s.object<GetSavingsPlansUtilizationRequest>(
    {
      timePeriod: dateIntervalSchema,
      granularity: s.optional(s.lazy(() => granularityGetSavingsPlansUtilizationRequestSchema)),
      filter: s.optional(s.lazy(() => expressionSchema)),
      sortBy: s.optional(s.lazy(() => sortDefinitionSchema)),
      _keysMap: {
        timePeriod: "TimePeriod",
        granularity: "Granularity",
        filter: "Filter",
        sortBy: "SortBy",
      },
    },
    { additionalProperties: s.json() },
  );
