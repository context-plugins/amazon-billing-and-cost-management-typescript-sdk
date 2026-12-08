import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { procurementPortalSchema, type ProcurementPortal } from "./procurement-portal.js";

export type ListProcurementPortalsResponse = {
  /** The list of procurement portals available for configuration. */
  procurementPortals: ProcurementPortal[];
  /** The token to use to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProcurementPortalsResponseSchema: Schema<ListProcurementPortalsResponse> =
  s.object<ListProcurementPortalsResponse>(
    {
      procurementPortals: s.array(s.lazy(() => procurementPortalSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        procurementPortals: "ProcurementPortals",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
