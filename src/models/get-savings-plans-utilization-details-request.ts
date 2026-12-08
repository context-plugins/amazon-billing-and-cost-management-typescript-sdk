import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSchema, type DataType } from "./data-type.js";
import { dateIntervalSchema, type DateInterval } from "./date-interval.js";
import { expressionSchema, type Expression } from "./expression.js";
import { sortDefinitionSchema, type SortDefinition } from "./sort-definition.js";

export type GetSavingsPlansUtilizationDetailsRequest = {
  timePeriod: DateInterval;
  filter?: Expression;
  /** The data type. */
  dataType?: DataType[];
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

export const getSavingsPlansUtilizationDetailsRequestSchema: Schema<GetSavingsPlansUtilizationDetailsRequest> =
  s.object<GetSavingsPlansUtilizationDetailsRequest>(
    {
      timePeriod: dateIntervalSchema,
      filter: s.optional(s.lazy(() => expressionSchema)),
      dataType: s.optional(s.array(s.lazy(() => dataTypeSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      sortBy: s.optional(s.lazy(() => sortDefinitionSchema)),
      _keysMap: {
        timePeriod: "TimePeriod",
        filter: "Filter",
        dataType: "DataType",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        sortBy: "SortBy",
      },
    },
    { additionalProperties: s.json() },
  );
