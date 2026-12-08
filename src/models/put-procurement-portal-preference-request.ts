import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSchema, type Contact } from "./contact.js";
import {
  einvoiceDeliveryPreferenceSchema,
  type EinvoiceDeliveryPreference,
} from "./einvoice-delivery-preference.js";
import {
  marketplacePunchOutPreferenceSchema,
  type MarketplacePunchOutPreference,
} from "./marketplace-punch-out-preference.js";
import {
  procurementPortalPreferenceSelectorSchema,
  type ProcurementPortalPreferenceSelector,
} from "./procurement-portal-preference-selector.js";
import { testEnvPreferenceInputSchema, type TestEnvPreferenceInput } from "./test-env-preference-input.js";

export type PutProcurementPortalPreferenceRequest = {
  /** The Amazon Resource Name (ARN) of the procurement portal preference to update. */
  procurementPortalPreferenceArn: string;
  selector?: ProcurementPortalPreferenceSelector;
  /**
   * The updated shared secret or authentication credential for the procurement portal. This value
   * must be encrypted at rest.
   */
  procurementPortalSharedSecret?: string;
  /**
   * The updated endpoint URL where e-invoices will be delivered to the procurement portal. Must be
   * a valid HTTPS URL.
   */
  procurementPortalInstanceEndpoint?: string;
  testEnvPreference?: TestEnvPreferenceInput;
  /**
   * Updated flag indicating whether e-invoice delivery is enabled for this procurement portal
   * preference.
   */
  einvoiceDeliveryEnabled: boolean;
  einvoiceDeliveryPreference?: EinvoiceDeliveryPreference;
  /**
   * Updated flag indicating whether purchase order retrieval is enabled for this procurement portal
   * preference.
   */
  purchaseOrderRetrievalEnabled: boolean;
  /**
   * Whether Marketplace PunchOut is enabled for this connection. Defaults to false if not provided.
   */
  marketplacePunchOutEnabled?: boolean;
  marketplacePunchOutPreference?: MarketplacePunchOutPreference;
  /** Updated list of contact information for portal administrators and technical contacts. */
  contacts: Contact[];
  /** A unique, case-sensitive identifier that you provide to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putProcurementPortalPreferenceRequestSchema: Schema<PutProcurementPortalPreferenceRequest> =
  s.object<PutProcurementPortalPreferenceRequest>(
    {
      procurementPortalPreferenceArn: s.string(),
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
      clientToken: s.optional(s.string()),
      _keysMap: {
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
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
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
