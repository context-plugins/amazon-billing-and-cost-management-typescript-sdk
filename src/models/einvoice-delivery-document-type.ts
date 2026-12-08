import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EinvoiceDeliveryDocumentType = {
  AwsCloudInvoice: "AWS_CLOUD_INVOICE",
  AwsCloudCreditMemo: "AWS_CLOUD_CREDIT_MEMO",
  AwsMarketplaceInvoice: "AWS_MARKETPLACE_INVOICE",
  AwsMarketplaceCreditMemo: "AWS_MARKETPLACE_CREDIT_MEMO",
  AwsRequestForPayment: "AWS_REQUEST_FOR_PAYMENT",
} as const;
export type EinvoiceDeliveryDocumentType =
  | (typeof EinvoiceDeliveryDocumentType)[keyof typeof EinvoiceDeliveryDocumentType]
  | (string & {});

export const einvoiceDeliveryDocumentTypeSchema: EnumSchema<EinvoiceDeliveryDocumentType> =
  s.enumOf<EinvoiceDeliveryDocumentType>(EinvoiceDeliveryDocumentType);
