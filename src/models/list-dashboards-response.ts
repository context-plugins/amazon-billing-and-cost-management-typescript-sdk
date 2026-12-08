import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dashboardReferenceSchema, type DashboardReference } from "./dashboard-reference.js";

export type ListDashboardsResponse = {
  /** An array of dashboard references, containing basic information about each dashboard. */
  dashboards: DashboardReference[];
  /**
   * The token to use to retrieve the next page of results. Not returned if there are no more
   * results to retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDashboardsResponseSchema: Schema<ListDashboardsResponse> = s.object<ListDashboardsResponse>(
  {
    dashboards: s.array(s.lazy(() => dashboardReferenceSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
