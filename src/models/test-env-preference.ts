import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestEnvPreference = {
  /**
   * The domain identifier for the buyer in the test environment of the procurement portal.
   *
   * @default "NetworkID"
   */
  buyerDomain?: "NetworkID";
  /** The unique identifier for the buyer in the test environment of the procurement portal. */
  buyerIdentifier: string;
  /**
   * The domain identifier for the supplier in the test environment of the procurement portal.
   *
   * @default "NetworkID"
   */
  supplierDomain?: "NetworkID";
  /** The unique identifier for the supplier in the test environment of the procurement portal. */
  supplierIdentifier: string;
  /**
   * The shared secret or authentication credential used for secure communication with the test
   * environment.
   */
  procurementPortalSharedSecret?: string;
  /** The endpoint URL where e-invoices are delivered in the test environment. */
  procurementPortalInstanceEndpoint?: string;
  /** The endpoint URL used for retrieving purchase orders in the test environment. */
  purchaseOrderRetrievalEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testEnvPreferenceSchema: Schema<TestEnvPreference> = s.object<TestEnvPreference>(
  {
    buyerDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
    buyerIdentifier: s.string(),
    supplierDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
    supplierIdentifier: s.string(),
    procurementPortalSharedSecret: s.optional(s.string()),
    procurementPortalInstanceEndpoint: s.optional(s.string()),
    purchaseOrderRetrievalEndpoint: s.optional(s.string()),
    _keysMap: {
      buyerDomain: "BuyerDomain",
      buyerIdentifier: "BuyerIdentifier",
      supplierDomain: "SupplierDomain",
      supplierIdentifier: "SupplierIdentifier",
      procurementPortalSharedSecret: "ProcurementPortalSharedSecret",
      procurementPortalInstanceEndpoint: "ProcurementPortalInstanceEndpoint",
      purchaseOrderRetrievalEndpoint: "PurchaseOrderRetrievalEndpoint",
    },
  },
  { additionalProperties: s.json() },
);
