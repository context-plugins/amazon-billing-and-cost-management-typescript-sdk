import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  einvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummarySchema,
  type EinvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummary,
} from "./einvoice-delivery-preference-status-procurement-portal-preference-summary.js";
import { procurementPortalNameSchema, type ProcurementPortalName } from "./procurement-portal-name.js";
import {
  procurementPortalPreferenceSelectorSchema,
  type ProcurementPortalPreferenceSelector,
} from "./procurement-portal-preference-selector.js";
import {
  purchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummarySchema,
  type PurchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummary,
} from "./purchase-order-retrieval-preference-status-procurement-portal-preference-summary.js";

export type ProcurementPortalPreferenceSummary = {
  /**
   * The Amazon Web Services account ID associated with this procurement portal preference summary.
   */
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
  /** Indicates whether e-invoice delivery is enabled for this procurement portal preference. */
  einvoiceDeliveryEnabled: boolean;
  /**
   * Indicates whether purchase order retrieval is enabled for this procurement portal preference.
   */
  purchaseOrderRetrievalEnabled: boolean;
  /**
   * Indicates whether Marketplace PunchOut is enabled for this procurement portal preference.
   * Defaults to false.
   */
  marketplacePunchOutEnabled?: boolean;
  /** The current status of the e-invoice delivery preference in this summary. */
  einvoiceDeliveryPreferenceStatus?: EinvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummary;
  /** The reason for the current e-invoice delivery preference status in this summary. */
  einvoiceDeliveryPreferenceStatusReason?: string;
  /** The current status of the purchase order retrieval preference in this summary. */
  purchaseOrderRetrievalPreferenceStatus?: PurchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummary;
  /** The reason for the current purchase order retrieval preference status in this summary. */
  purchaseOrderRetrievalPreferenceStatusReason?: string;
  /** The version number of the procurement portal preference configuration in this summary. */
  version: number;
  /** The date and time when the procurement portal preference was created. */
  createDate: string;
  /** The date and time when the procurement portal preference was last updated. */
  lastUpdateDate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const procurementPortalPreferenceSummarySchema: Schema<ProcurementPortalPreferenceSummary> =
  s.object<ProcurementPortalPreferenceSummary>(
    {
      awsAccountId: s.string(),
      procurementPortalPreferenceArn: s.string(),
      procurementPortalName: procurementPortalNameSchema,
      buyerDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
      buyerIdentifier: s.string(),
      supplierDomain: s.defaulted(s.literal("NetworkID"), "NetworkID"),
      supplierIdentifier: s.string(),
      selector: s.optional(s.lazy(() => procurementPortalPreferenceSelectorSchema)),
      einvoiceDeliveryEnabled: s.boolean(),
      purchaseOrderRetrievalEnabled: s.boolean(),
      marketplacePunchOutEnabled: s.optional(s.boolean()),
      einvoiceDeliveryPreferenceStatus: s.optional(
        s.lazy(() => einvoiceDeliveryPreferenceStatusProcurementPortalPreferenceSummarySchema),
      ),
      einvoiceDeliveryPreferenceStatusReason: s.optional(s.string()),
      purchaseOrderRetrievalPreferenceStatus: s.optional(
        s.lazy(() => purchaseOrderRetrievalPreferenceStatusProcurementPortalPreferenceSummarySchema),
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
        einvoiceDeliveryEnabled: "EinvoiceDeliveryEnabled",
        purchaseOrderRetrievalEnabled: "PurchaseOrderRetrievalEnabled",
        marketplacePunchOutEnabled: "MarketplacePunchOutEnabled",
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
