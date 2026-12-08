import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DocumentTypeInvoiceConfiguration = {
  AwsCloudInvoice: "AWS_CLOUD_INVOICE",
  AwsCloudCreditMemo: "AWS_CLOUD_CREDIT_MEMO",
  AwsMarketplaceInvoice: "AWS_MARKETPLACE_INVOICE",
  AwsMarketplaceCreditMemo: "AWS_MARKETPLACE_CREDIT_MEMO",
  AwsRequestForPayment: "AWS_REQUEST_FOR_PAYMENT",
} as const;
export type DocumentTypeInvoiceConfiguration =
  | (typeof DocumentTypeInvoiceConfiguration)[keyof typeof DocumentTypeInvoiceConfiguration]
  | (string & {});

export const documentTypeInvoiceConfigurationSchema: EnumSchema<DocumentTypeInvoiceConfiguration> =
  s.enumOf<DocumentTypeInvoiceConfiguration>(DocumentTypeInvoiceConfiguration);
