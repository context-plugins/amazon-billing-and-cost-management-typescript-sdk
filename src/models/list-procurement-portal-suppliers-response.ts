import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  procurementPortalSupplierSchema,
  type ProcurementPortalSupplier,
} from "./procurement-portal-supplier.js";

export type ListProcurementPortalSuppliersResponse = {
  /** The list of suppliers configured for the specified procurement portal. */
  procurementPortalSuppliers: ProcurementPortalSupplier[];
  /** The token to use to retrieve the next set of results, or null if there are no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProcurementPortalSuppliersResponseSchema: Schema<ListProcurementPortalSuppliersResponse> =
  s.object<ListProcurementPortalSuppliersResponse>(
    {
      procurementPortalSuppliers: s.array(s.lazy(() => procurementPortalSupplierSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        procurementPortalSuppliers: "ProcurementPortalSuppliers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
