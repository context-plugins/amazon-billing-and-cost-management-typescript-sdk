import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  granularityGetSavingsPlansCoverageRequestSchema,
  type GranularityGetSavingsPlansCoverageRequest,
} from "./granularity-get-savings-plans-coverage-request.js";
import {
  groupDefinitionAwsCostExplorerServiceOperationsApiSchema,
  type GroupDefinitionAwsCostExplorerServiceOperationsApi,
} from "./group-definition-aws-cost-explorer-service-operations-api.js";
import { sortDefinitionSchema, type SortDefinition } from "./sort-definition.js";

export type GetSavingsPlansCoverageRequest = {
  timePeriod: DateInterval;
  /** You can group the data using the attributes INSTANCE_FAMILY, REGION, or SERVICE. */
  groupBy?: GroupDefinitionAwsCostExplorerServiceOperationsApi[];
  /**
   * The granularity of the Amazon Web Services cost data for your Savings Plans. Granularity can't
   * be set if GroupBy is set. The GetSavingsPlansCoverage operation supports only DAILY and MONTHLY
   * granularities.
   */
  granularity?: GranularityGetSavingsPlansCoverageRequest;
  filter?: Expression;
  /**
   * The measurement that you want your Savings Plans coverage reported in. The only valid value is
   * SpendCoveredBySavingsPlans.
   */
  metrics?: string[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextToken?: string;
  /**
   * The number of items to be returned in a response. The default is 20, with a minimum value of 1.
   */
  maxResults?: number;
  sortBy?: SortDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSavingsPlansCoverageRequestSchema: Schema<GetSavingsPlansCoverageRequest> =
  s.object<GetSavingsPlansCoverageRequest>(
    {
      timePeriod: dateIntervalSchema,
      groupBy: s.optional(s.array(s.lazy(() => groupDefinitionAwsCostExplorerServiceOperationsApiSchema))),
      granularity: s.optional(s.lazy(() => granularityGetSavingsPlansCoverageRequestSchema)),
      filter: s.optional(s.lazy(() => expressionSchema)),
      metrics: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      sortBy: s.optional(s.lazy(() => sortDefinitionSchema)),
      _keysMap: {
        timePeriod: "TimePeriod",
        groupBy: "GroupBy",
        granularity: "Granularity",
        filter: "Filter",
        metrics: "Metrics",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        sortBy: "SortBy",
      },
    },
    { additionalProperties: s.json() },
  );
