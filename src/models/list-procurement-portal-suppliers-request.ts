import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListProcurementPortalSuppliersRequest = {
  /**
   * The unique identifier of the procurement portal for which to list suppliers. Use the
   * PortalIdentifier value returned by ListProcurementPortals.
   */
  portalIdentifier: string;
  /** The token for the next set of results. You received this token from a previous call. */
  nextToken?: string;
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned NextToken value. Default is 100.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProcurementPortalSuppliersRequestSchema: Schema<ListProcurementPortalSuppliersRequest> =
  s.object<ListProcurementPortalSuppliersRequest>(
    {
      portalIdentifier: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        portalIdentifier: "PortalIdentifier",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
