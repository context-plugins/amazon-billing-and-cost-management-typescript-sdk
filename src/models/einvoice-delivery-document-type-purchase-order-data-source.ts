import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of e-invoice document that requires purchase order data. */
export const EinvoiceDeliveryDocumentTypePurchaseOrderDataSource = {
  AwsCloudInvoice: "AWS_CLOUD_INVOICE",
  AwsCloudCreditMemo: "AWS_CLOUD_CREDIT_MEMO",
  AwsMarketplaceInvoice: "AWS_MARKETPLACE_INVOICE",
  AwsMarketplaceCreditMemo: "AWS_MARKETPLACE_CREDIT_MEMO",
  AwsRequestForPayment: "AWS_REQUEST_FOR_PAYMENT",
} as const;
export type EinvoiceDeliveryDocumentTypePurchaseOrderDataSource =
  | (typeof EinvoiceDeliveryDocumentTypePurchaseOrderDataSource)[keyof typeof EinvoiceDeliveryDocumentTypePurchaseOrderDataSource]
  | (string & {});

export const einvoiceDeliveryDocumentTypePurchaseOrderDataSourceSchema: EnumSchema<EinvoiceDeliveryDocumentTypePurchaseOrderDataSource> =
  s.enumOf<EinvoiceDeliveryDocumentTypePurchaseOrderDataSource>(
    EinvoiceDeliveryDocumentTypePurchaseOrderDataSource,
  );
