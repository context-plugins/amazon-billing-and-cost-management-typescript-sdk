import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSchema, type Contact } from "./contact.js";
import {
  einvoiceDeliveryPreferenceSchema,
  type EinvoiceDeliveryPreference,
} from "./einvoice-delivery-preference.js";
import { invoicingResourceTagSchema, type InvoicingResourceTag } from "./invoicing-resource-tag.js";
import {
  marketplacePunchOutPreferenceSchema,
  type MarketplacePunchOutPreference,
} from "./marketplace-punch-out-preference.js";
import { procurementPortalNameSchema, type ProcurementPortalName } from "./procurement-portal-name.js";
import {
  procurementPortalPreferenceSelectorSchema,
  type ProcurementPortalPreferenceSelector,
} from "./procurement-portal-preference-selector.js";
import { testEnvPreferenceInputSchema, type TestEnvPreferenceInput } from "./test-env-preference-input.js";

export type CreateProcurementPortalPreferenceRequest = {
  /** The name of the procurement portal. */
  procurementPortalName: ProcurementPortalName;
  /** The domain identifier for the buyer in the procurement portal. @default "NetworkID" */
  buyerDomain?: "NetworkID";
  /** The unique identifier for the buyer in the procurement portal. */
  buyerIdentifier: string;
  /** The domain identifier for the supplier in the procurement portal. @default "NetworkID" */
  supplierDomain?: "NetworkID";
  /** The unique identifier for the supplier in the procurement portal. */
  supplierIdentifier: string;
  selector?: ProcurementPortalPreferenceSelector;
  /**
   * The shared secret or authentication credential used to establish secure communication with the
   * procurement portal. This value must be encrypted at rest.
   */
  procurementPortalSharedSecret?: string;
  /**
   * The endpoint URL where e-invoices will be delivered to the procurement portal. Must be a valid
   * HTTPS URL.
   */
  procurementPortalInstanceEndpoint?: string;
  testEnvPreference?: TestEnvPreferenceInput;
  /**
   * Indicates whether e-invoice delivery is enabled for this procurement portal preference. Set to
   * true to enable e-invoice delivery, false to disable.
   */
  einvoiceDeliveryEnabled: boolean;
  einvoiceDeliveryPreference?: EinvoiceDeliveryPreference;
  /**
   * Indicates whether purchase order retrieval is enabled for this procurement portal preference.
   * Set to true to enable PO retrieval, false to disable.
   */
  purchaseOrderRetrievalEnabled: boolean;
  /** Defaults to false if not provided. */
  marketplacePunchOutEnabled?: boolean;
  marketplacePunchOutPreference?: MarketplacePunchOutPreference;
  /**
   * List of contact information for portal administrators and technical contacts responsible for
   * the e-invoice integration.
   */
  contacts: Contact[];
  /**
   * The tags to apply to this procurement portal preference resource. Each tag consists of a key
   * and an optional value.
   */
  resourceTags?: InvoicingResourceTag[];
  /** A unique, case-sensitive identifier that you provide to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createProcurementPortalPreferenceRequestSchema: Schema<CreateProcurementPortalPreferenceRequest> =
  s.object<CreateProcurementPortalPreferenceRequest>(
    {
      procurementPortalName: procurementPortalNameSchema,
      buyerDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
      buyerIdentifier: s.string(),
      supplierDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
      supplierIdentifier: s.string(),
      selector: s.optional(s.lazy(() => procurementPortalPreferenceSelectorSchema)),
      procurementPortalSharedSecret: s.optional(s.string()),
      procurementPortalInstanceEndpoint: s.optional(s.string()),
      testEnvPreference: s.optional(s.lazy(() => testEnvPreferenceInputSchema)),
      einvoiceDeliveryEnabled: s.boolean(),
      einvoiceDeliveryPreference: s.optional(s.lazy(() => einvoiceDeliveryPreferenceSchema)),
      purchaseOrderRetrievalEnabled: s.boolean(),
      marketplacePunchOutEnabled: s.optional(s.boolean()),
      marketplacePunchOutPreference: s.optional(s.lazy(() => marketplacePunchOutPreferenceSchema)),
      contacts: s.array(s.lazy(() => contactSchema)),
      resourceTags: s.optional(s.array(s.lazy(() => invoicingResourceTagSchema))),
      clientToken: s.optional(s.string()),
      _keysMap: {
        procurementPortalName: "ProcurementPortalName",
        buyerDomain: "BuyerDomain",
        buyerIdentifier: "BuyerIdentifier",
        supplierDomain: "SupplierDomain",
        supplierIdentifier: "SupplierIdentifier",
        selector: "Selector",
        procurementPortalSharedSecret: "ProcurementPortalSharedSecret",
        procurementPortalInstanceEndpoint: "ProcurementPortalInstanceEndpoint",
        testEnvPreference: "TestEnvPreference",
        einvoiceDeliveryEnabled: "EinvoiceDeliveryEnabled",
        einvoiceDeliveryPreference: "EinvoiceDeliveryPreference",
        purchaseOrderRetrievalEnabled: "PurchaseOrderRetrievalEnabled",
        marketplacePunchOutEnabled: "MarketplacePunchOutEnabled",
        marketplacePunchOutPreference: "MarketplacePunchOutPreference",
        contacts: "Contacts",
        resourceTags: "ResourceTags",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
