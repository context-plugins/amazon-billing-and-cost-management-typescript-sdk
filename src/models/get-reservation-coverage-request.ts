import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  granularityGetReservationCoverageRequestSchema,
  type GranularityGetReservationCoverageRequest,
} from "./granularity-get-reservation-coverage-request.js";
import {
  groupDefinitionAwsCostExplorerServiceOperationsApiSchema,
  type GroupDefinitionAwsCostExplorerServiceOperationsApi,
} from "./group-definition-aws-cost-explorer-service-operations-api.js";
import { sortDefinitionSchema, type SortDefinition } from "./sort-definition.js";

export type GetReservationCoverageRequest = {
  timePeriod: DateInterval;
  /**
   * You can group the data by the following attributes: AZ CACHE_ENGINE DATABASE_ENGINE
   * DEPLOYMENT_OPTION INSTANCE_TYPE INVOICING_ENTITY LINKED_ACCOUNT OPERATING_SYSTEM PLATFORM
   * REGION TENANCY
   */
  groupBy?: GroupDefinitionAwsCostExplorerServiceOperationsApi[];
  /**
   * The granularity of the Amazon Web Services cost data for the reservation. Valid values are
   * MONTHLY and DAILY. If GroupBy is set, Granularity can't be set. If Granularity isn't set, the
   * response object doesn't include Granularity, either MONTHLY or DAILY. The
   * GetReservationCoverage operation supports only DAILY and MONTHLY granularities.
   */
  granularity?: GranularityGetReservationCoverageRequest;
  filter?: Expression;
  /**
   * The measurement that you want your reservation coverage reported in. Valid values are Hour,
   * Unit, and Cost. You can use multiple values in a request.
   */
  metrics?: string[];
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  sortBy?: SortDefinition;
  /**
   * The maximum number of objects that you returned for this request. If more objects are
   * available, in the response, Amazon Web Services provides a NextPageToken value that you can use
   * in a subsequent call to get the next batch of objects.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReservationCoverageRequestSchema: Schema<GetReservationCoverageRequest> =
  s.object<GetReservationCoverageRequest>(
    {
      timePeriod: dateIntervalSchema,
      groupBy: s.optional(s.array(s.lazy(() => groupDefinitionAwsCostExplorerServiceOperationsApiSchema))),
      granularity: s.optional(s.lazy(() => granularityGetReservationCoverageRequestSchema)),
      filter: s.optional(s.lazy(() => expressionSchema)),
      metrics: s.optional(s.array(s.string())),
      nextPageToken: s.optional(s.string()),
      sortBy: s.optional(s.lazy(() => sortDefinitionSchema)),
      maxResults: s.optional(s.int()),
      _keysMap: {
        timePeriod: "TimePeriod",
        groupBy: "GroupBy",
        granularity: "Granularity",
        filter: "Filter",
        metrics: "Metrics",
        nextPageToken: "NextPageToken",
        sortBy: "SortBy",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
