import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { environmentSchema, type Environment } from "./environment.js";

export type ProcurementPortalSupplier = {
  /** The unique identifier of the supplier within the procurement portal. */
  supplierIdentifier: string;
  /**
   * The Amazon Web Services seller of record associated with the supplier—the Amazon Web Services
   * legal entity that issues invoices for the account (for example, AWS_INC or AWS_EUROPE).
   */
  sellerOfRecord?: string;
  /** The two-letter ISO 3166-1 alpha-2 country code associated with the supplier. */
  countryCode?: string;
  /**
   * The environment identifier for the supplier in the procurement portal. PROD for production env,
   * or TEST for sandbox/test env.
   */
  environment?: Environment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const procurementPortalSupplierSchema: Schema<ProcurementPortalSupplier> =
  s.object<ProcurementPortalSupplier>(
    {
      supplierIdentifier: s.string(),
      sellerOfRecord: s.optional(s.string()),
      countryCode: s.optional(s.string()),
      environment: s.optional(s.lazy(() => environmentSchema)),
      _keysMap: {
        supplierIdentifier: "SupplierIdentifier",
        sellerOfRecord: "SellerOfRecord",
        countryCode: "CountryCode",
        environment: "Environment",
      },
    },
    { additionalProperties: s.json() },
  );
