import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  procurementPortalPreferenceSummarySchema,
  type ProcurementPortalPreferenceSummary,
} from "./procurement-portal-preference-summary.js";

export type ListProcurementPortalPreferencesResponse = {
  /** The list of procurement portal preferences associated with the Amazon Web Services account. */
  procurementPortalPreferences?: ProcurementPortalPreferenceSummary[];
  /** The token to use to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProcurementPortalPreferencesResponseSchema: Schema<ListProcurementPortalPreferencesResponse> =
  s.object<ListProcurementPortalPreferencesResponse>(
    {
      procurementPortalPreferences: s.optional(
        s.array(s.lazy(() => procurementPortalPreferenceSummarySchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        procurementPortalPreferences: "ProcurementPortalPreferences",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
