import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterActivityStatusSchema, type FilterActivityStatus } from "./filter-activity-status.js";
import {
  languageCodeListAccountActivitiesRequestSchema,
  type LanguageCodeListAccountActivitiesRequest,
} from "./language-code-list-account-activities-request.js";

export type ListAccountActivitiesRequest = {
  /**
   * The activity status filter. This field can be used to filter the response by activities status.
   */
  filterActivityStatuses?: FilterActivityStatus[];
  /**
   * A token from a previous paginated response. If this is specified, the response includes records
   * beginning from this token (inclusive), up to the number specified by maxResults.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output.
   */
  maxResults?: number;
  /** The language code used to return translated titles. */
  languageCode?: LanguageCodeListAccountActivitiesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAccountActivitiesRequestSchema: Schema<ListAccountActivitiesRequest> =
  s.object<ListAccountActivitiesRequest>(
    {
      filterActivityStatuses: s.optional(s.array(s.lazy(() => filterActivityStatusSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      languageCode: s.optional(s.lazy(() => languageCodeListAccountActivitiesRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
