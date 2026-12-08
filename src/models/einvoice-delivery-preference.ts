import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionTestingMethodSchema, type ConnectionTestingMethod } from "./connection-testing-method.js";
import {
  einvoiceDeliveryAttachmentTypeSchema,
  type EinvoiceDeliveryAttachmentType,
} from "./einvoice-delivery-attachment-type.js";
import {
  einvoiceDeliveryDocumentTypeSchema,
  type EinvoiceDeliveryDocumentType,
} from "./einvoice-delivery-document-type.js";
import { purchaseOrderDataSourceSchema, type PurchaseOrderDataSource } from "./purchase-order-data-source.js";

export type EinvoiceDeliveryPreference = {
  /** The types of e-invoice documents to be delivered. */
  einvoiceDeliveryDocumentTypes: EinvoiceDeliveryDocumentType[];
  /** The types of attachments to include with the e-invoice delivery. */
  einvoiceDeliveryAttachmentTypes?: EinvoiceDeliveryAttachmentType[];
  /** The communication protocol to use for e-invoice delivery. @default "CXML" */
  protocol?: "CXML";
  /** The sources of purchase order data to use for e-invoice generation and delivery. */
  purchaseOrderDataSources: PurchaseOrderDataSource[];
  /** The method to use for testing the connection to the procurement portal. */
  connectionTestingMethod: ConnectionTestingMethod;
  /** The date when e-invoice delivery should be activated for this preference. */
  einvoiceDeliveryActivationDate: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const einvoiceDeliveryPreferenceSchema: Schema<EinvoiceDeliveryPreference> =
  s.object<EinvoiceDeliveryPreference>(
    {
      einvoiceDeliveryDocumentTypes: s.array(s.lazy(() => einvoiceDeliveryDocumentTypeSchema)),
      einvoiceDeliveryAttachmentTypes: s.optional(
        s.array(s.lazy(() => einvoiceDeliveryAttachmentTypeSchema)),
      ),
      protocol: s.defaulted(s.literal("CXML"), "CXML"),
      purchaseOrderDataSources: s.array(s.lazy(() => purchaseOrderDataSourceSchema)),
      connectionTestingMethod: connectionTestingMethodSchema,
      einvoiceDeliveryActivationDate: s.string(),
      _keysMap: {
        einvoiceDeliveryDocumentTypes: "EinvoiceDeliveryDocumentTypes",
        einvoiceDeliveryAttachmentTypes: "EinvoiceDeliveryAttachmentTypes",
        protocol: "Protocol",
        purchaseOrderDataSources: "PurchaseOrderDataSources",
        connectionTestingMethod: "ConnectionTestingMethod",
        einvoiceDeliveryActivationDate: "EinvoiceDeliveryActivationDate",
      },
    },
    { additionalProperties: s.json() },
  );
