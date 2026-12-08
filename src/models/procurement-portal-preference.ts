import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSchema, type Contact } from "./contact.js";
import {
  einvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApiSchema,
  type EinvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi,
} from "./einvoice-delivery-preference-status-aws-cost-explorer-service-procurement-portal-preference-api.js";
import {
  einvoiceDeliveryPreferenceSchema,
  type EinvoiceDeliveryPreference,
} from "./einvoice-delivery-preference.js";
import {
  marketplacePunchOutPreferenceSchema,
  type MarketplacePunchOutPreference,
} from "./marketplace-punch-out-preference.js";
import { procurementPortalNameSchema, type ProcurementPortalName } from "./procurement-portal-name.js";
import {
  procurementPortalPreferenceSelectorSchema,
  type ProcurementPortalPreferenceSelector,
} from "./procurement-portal-preference-selector.js";
import {
  purchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApiSchema,
  type PurchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi,
} from "./purchase-order-retrieval-preference-status-aws-cost-explorer-service-procurement-portal-preference-api.js";
import { testEnvPreferenceSchema, type TestEnvPreference } from "./test-env-preference.js";

export type ProcurementPortalPreference = {
  /** The Amazon Web Services account ID associated with this procurement portal preference. */
  awsAccountId: string;
  /** The Amazon Resource Name (ARN) of the procurement portal preference. */
  procurementPortalPreferenceArn: string;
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
   * The shared secret or authentication credential used for secure communication with the
   * procurement portal.
   */
  procurementPortalSharedSecret?: string;
  /** The endpoint URL where e-invoices are delivered to the procurement portal. */
  procurementPortalInstanceEndpoint?: string;
  /** The endpoint URL used for retrieving purchase orders from the procurement portal. */
  purchaseOrderRetrievalEndpoint?: string;
  testEnvPreference?: TestEnvPreference;
  /** Indicates whether e-invoice delivery is enabled for this procurement portal preference. */
  einvoiceDeliveryEnabled: boolean;
  einvoiceDeliveryPreference?: EinvoiceDeliveryPreference;
  /**
   * Indicates whether purchase order retrieval is enabled for this procurement portal preference.
   */
  purchaseOrderRetrievalEnabled: boolean;
  /**
   * Indicates whether Marketplace PunchOut is enabled for this procurement portal preference.
   * Defaults to false.
   */
  marketplacePunchOutEnabled?: boolean;
  marketplacePunchOutPreference?: MarketplacePunchOutPreference;
  /** List of contact information for portal administrators and technical contacts. */
  contacts?: Contact[];
  /** The current status of the e-invoice delivery preference. */
  einvoiceDeliveryPreferenceStatus?: EinvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi;
  /** The reason for the current e-invoice delivery preference status. */
  einvoiceDeliveryPreferenceStatusReason?: string;
  /** The current status of the purchase order retrieval preference. */
  purchaseOrderRetrievalPreferenceStatus?: PurchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApi;
  /** The reason for the current purchase order retrieval preference status. */
  purchaseOrderRetrievalPreferenceStatusReason?: string;
  /** The version number of the procurement portal preference configuration. */
  version: number;
  /** The date and time when the procurement portal preference was created. */
  createDate: string;
  /** The date and time when the procurement portal preference was last updated. */
  lastUpdateDate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const procurementPortalPreferenceSchema: Schema<ProcurementPortalPreference> =
  s.object<ProcurementPortalPreference>(
    {
      awsAccountId: s.string(),
      procurementPortalPreferenceArn: s.string(),
      procurementPortalName: procurementPortalNameSchema,
      buyerDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
      buyerIdentifier: s.string(),
      supplierDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
      supplierIdentifier: s.string(),
      selector: s.optional(s.lazy(() => procurementPortalPreferenceSelectorSchema)),
      procurementPortalSharedSecret: s.optional(s.string()),
      procurementPortalInstanceEndpoint: s.optional(s.string()),
      purchaseOrderRetrievalEndpoint: s.optional(s.string()),
      testEnvPreference: s.optional(s.lazy(() => testEnvPreferenceSchema)),
      einvoiceDeliveryEnabled: s.boolean(),
      einvoiceDeliveryPreference: s.optional(s.lazy(() => einvoiceDeliveryPreferenceSchema)),
      purchaseOrderRetrievalEnabled: s.boolean(),
      marketplacePunchOutEnabled: s.optional(s.boolean()),
      marketplacePunchOutPreference: s.optional(s.lazy(() => marketplacePunchOutPreferenceSchema)),
      contacts: s.optional(s.array(s.lazy(() => contactSchema))),
      einvoiceDeliveryPreferenceStatus: s.optional(
        s.lazy(() =>
          einvoiceDeliveryPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApiSchema,
        ),
      ),
      einvoiceDeliveryPreferenceStatusReason: s.optional(s.string()),
      purchaseOrderRetrievalPreferenceStatus: s.optional(
        s.lazy(() =>
          purchaseOrderRetrievalPreferenceStatusAwsCostExplorerServiceProcurementPortalPreferenceApiSchema,
        ),
      ),
      purchaseOrderRetrievalPreferenceStatusReason: s.optional(s.string()),
      version: s.int(),
      createDate: s.string(),
      lastUpdateDate: s.string(),
      _keysMap: {
        awsAccountId: "AwsAccountId",
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
        procurementPortalName: "ProcurementPortalName",
        buyerDomain: "BuyerDomain",
        buyerIdentifier: "BuyerIdentifier",
        supplierDomain: "SupplierDomain",
        supplierIdentifier: "SupplierIdentifier",
        selector: "Selector",
        procurementPortalSharedSecret: "ProcurementPortalSharedSecret",
        procurementPortalInstanceEndpoint: "ProcurementPortalInstanceEndpoint",
        purchaseOrderRetrievalEndpoint: "PurchaseOrderRetrievalEndpoint",
        testEnvPreference: "TestEnvPreference",
        einvoiceDeliveryEnabled: "EinvoiceDeliveryEnabled",
        einvoiceDeliveryPreference: "EinvoiceDeliveryPreference",
        purchaseOrderRetrievalEnabled: "PurchaseOrderRetrievalEnabled",
        marketplacePunchOutEnabled: "MarketplacePunchOutEnabled",
        marketplacePunchOutPreference: "MarketplacePunchOutPreference",
        contacts: "Contacts",
        einvoiceDeliveryPreferenceStatus: "EinvoiceDeliveryPreferenceStatus",
        einvoiceDeliveryPreferenceStatusReason: "EinvoiceDeliveryPreferenceStatusReason",
        purchaseOrderRetrievalPreferenceStatus: "PurchaseOrderRetrievalPreferenceStatus",
        purchaseOrderRetrievalPreferenceStatusReason: "PurchaseOrderRetrievalPreferenceStatusReason",
        version: "Version",
        createDate: "CreateDate",
        lastUpdateDate: "LastUpdateDate",
      },
    },
    { additionalProperties: s.json() },
  );
