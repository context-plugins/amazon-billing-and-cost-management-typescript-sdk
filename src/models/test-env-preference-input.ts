import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestEnvPreferenceInput = {
  /** The domain identifier to use for the buyer in the test environment. @default "NetworkID" */
  buyerDomain?: "NetworkID";
  /** The unique identifier to use for the buyer in the test environment. */
  buyerIdentifier: string;
  /** The domain identifier to use for the supplier in the test environment. @default "NetworkID" */
  supplierDomain?: "NetworkID";
  /** The unique identifier to use for the supplier in the test environment. */
  supplierIdentifier: string;
  /**
   * The shared secret or authentication credential to use for secure communication in the test
   * environment.
   */
  procurementPortalSharedSecret?: string;
  /** The endpoint URL where e-invoices will be delivered in the test environment. */
  procurementPortalInstanceEndpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testEnvPreferenceInputSchema: Schema<TestEnvPreferenceInput> = s.object<TestEnvPreferenceInput>(
  {
    buyerDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
    buyerIdentifier: s.string(),
    supplierDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
    supplierIdentifier: s.string(),
    procurementPortalSharedSecret: s.optional(s.string()),
    procurementPortalInstanceEndpoint: s.optional(s.string()),
    _keysMap: {
      buyerDomain: "BuyerDomain",
      buyerIdentifier: "BuyerIdentifier",
      supplierDomain: "SupplierDomain",
      supplierIdentifier: "SupplierIdentifier",
      procurementPortalSharedSecret: "ProcurementPortalSharedSecret",
      procurementPortalInstanceEndpoint: "ProcurementPortalInstanceEndpoint",
    },
  },
  { additionalProperties: s.json() },
);
