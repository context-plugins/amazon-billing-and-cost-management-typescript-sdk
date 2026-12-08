import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  einvoiceDeliveryDocumentTypePurchaseOrderDataSourceSchema,
  type EinvoiceDeliveryDocumentTypePurchaseOrderDataSource,
} from "./einvoice-delivery-document-type-purchase-order-data-source.js";
import {
  purchaseOrderDataSourceTypeSchema,
  type PurchaseOrderDataSourceType,
} from "./purchase-order-data-source-type.js";

export type PurchaseOrderDataSource = {
  /** The type of e-invoice document that requires purchase order data. */
  einvoiceDeliveryDocumentType?: EinvoiceDeliveryDocumentTypePurchaseOrderDataSource;
  /** The type of source for purchase order data. */
  purchaseOrderDataSourceType?: PurchaseOrderDataSourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const purchaseOrderDataSourceSchema: Schema<PurchaseOrderDataSource> =
  s.object<PurchaseOrderDataSource>(
    {
      einvoiceDeliveryDocumentType: s.optional(
        s.lazy(() => einvoiceDeliveryDocumentTypePurchaseOrderDataSourceSchema),
      ),
      purchaseOrderDataSourceType: s.optional(s.lazy(() => purchaseOrderDataSourceTypeSchema)),
      _keysMap: {
        einvoiceDeliveryDocumentType: "EinvoiceDeliveryDocumentType",
        purchaseOrderDataSourceType: "PurchaseOrderDataSourceType",
      },
    },
    { additionalProperties: s.json() },
  );
