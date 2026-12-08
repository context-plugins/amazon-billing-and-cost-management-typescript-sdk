import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  einvoiceDeliveryPreferenceStatusSchema,
  type EinvoiceDeliveryPreferenceStatus,
} from "./einvoice-delivery-preference-status.js";
import {
  purchaseOrderRetrievalPreferenceStatusSchema,
  type PurchaseOrderRetrievalPreferenceStatus,
} from "./purchase-order-retrieval-preference-status.js";

export type UpdateProcurementPortalPreferenceStatusRequest = {
  /** The Amazon Resource Name (ARN) of the procurement portal preference to update. */
  procurementPortalPreferenceArn: string;
  /** The updated status of the e-invoice delivery preference. */
  einvoiceDeliveryPreferenceStatus?: EinvoiceDeliveryPreferenceStatus;
  /**
   * The reason for the e-invoice delivery preference status update, providing context for the
   * change.
   */
  einvoiceDeliveryPreferenceStatusReason?: string;
  /** The updated status of the purchase order retrieval preference. */
  purchaseOrderRetrievalPreferenceStatus?: PurchaseOrderRetrievalPreferenceStatus;
  /**
   * The reason for the purchase order retrieval preference status update, providing context for the
   * change.
   */
  purchaseOrderRetrievalPreferenceStatusReason?: string;
  /** A unique, case-sensitive identifier that you provide to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProcurementPortalPreferenceStatusRequestSchema: Schema<UpdateProcurementPortalPreferenceStatusRequest> =
  s.object<UpdateProcurementPortalPreferenceStatusRequest>(
    {
      procurementPortalPreferenceArn: s.string(),
      einvoiceDeliveryPreferenceStatus: s.optional(s.lazy(() => einvoiceDeliveryPreferenceStatusSchema)),
      einvoiceDeliveryPreferenceStatusReason: s.optional(s.string()),
      purchaseOrderRetrievalPreferenceStatus: s.optional(
        s.lazy(() => purchaseOrderRetrievalPreferenceStatusSchema),
      ),
      purchaseOrderRetrievalPreferenceStatusReason: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        procurementPortalPreferenceArn: "ProcurementPortalPreferenceArn",
        einvoiceDeliveryPreferenceStatus: "EinvoiceDeliveryPreferenceStatus",
        einvoiceDeliveryPreferenceStatusReason: "EinvoiceDeliveryPreferenceStatusReason",
        purchaseOrderRetrievalPreferenceStatus: "PurchaseOrderRetrievalPreferenceStatus",
        purchaseOrderRetrievalPreferenceStatusReason: "PurchaseOrderRetrievalPreferenceStatusReason",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
