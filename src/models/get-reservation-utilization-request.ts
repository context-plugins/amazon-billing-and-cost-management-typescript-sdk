import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import {
  granularityGetReservationUtilizationRequestSchema,
  type GranularityGetReservationUtilizationRequest,
} from "./granularity-get-reservation-utilization-request.js";
import {
  groupDefinitionAwsCostExplorerServiceOperationsApiSchema,
  type GroupDefinitionAwsCostExplorerServiceOperationsApi,
} from "./group-definition-aws-cost-explorer-service-operations-api.js";
import { sortDefinitionSchema, type SortDefinition } from "./sort-definition.js";

export type GetReservationUtilizationRequest = {
  timePeriod: DateInterval;
  /** Groups only by SUBSCRIPTION_ID. Metadata is included. */
  groupBy?: GroupDefinitionAwsCostExplorerServiceOperationsApi[];
  /**
   * If GroupBy is set, Granularity can't be set. If Granularity isn't set, the response object
   * doesn't include Granularity, either MONTHLY or DAILY. If both GroupBy and Granularity aren't
   * set, GetReservationUtilization defaults to DAILY. The GetReservationUtilization operation
   * supports only DAILY and MONTHLY granularities.
   */
  granularity?: GranularityGetReservationUtilizationRequest;
  filter?: Expression;
  sortBy?: SortDefinition;
  /**
   * The token to retrieve the next set of results. Amazon Web Services provides the token when the
   * response from a previous call has more results than the maximum page size.
   */
  nextPageToken?: string;
  /**
   * The maximum number of objects that you returned for this request. If more objects are
   * available, in the response, Amazon Web Services provides a NextPageToken value that you can use
   * in a subsequent call to get the next batch of objects.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReservationUtilizationRequestSchema: Schema<GetReservationUtilizationRequest> =
  s.object<GetReservationUtilizationRequest>(
    {
      timePeriod: dateIntervalSchema,
      groupBy: s.optional(s.array(s.lazy(() => groupDefinitionAwsCostExplorerServiceOperationsApiSchema))),
      granularity: s.optional(s.lazy(() => granularityGetReservationUtilizationRequestSchema)),
      filter: s.optional(s.lazy(() => expressionSchema)),
      sortBy: s.optional(s.lazy(() => sortDefinitionSchema)),
      nextPageToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        timePeriod: "TimePeriod",
        groupBy: "GroupBy",
        granularity: "Granularity",
        filter: "Filter",
        sortBy: "SortBy",
        nextPageToken: "NextPageToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
