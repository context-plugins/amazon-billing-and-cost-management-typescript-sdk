import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The query identifier type (INVOICE_ID or ACCOUNT_ID). */
export const ResourceTypeInvoiceSummariesSelector = {
  AccountId: "ACCOUNT_ID",
  InvoiceId: "INVOICE_ID",
} as const;
export type ResourceTypeInvoiceSummariesSelector =
  | (typeof ResourceTypeInvoiceSummariesSelector)[keyof typeof ResourceTypeInvoiceSummariesSelector]
  | (string & {});

export const resourceTypeInvoiceSummariesSelectorSchema: EnumSchema<ResourceTypeInvoiceSummariesSelector> =
  s.enumOf<ResourceTypeInvoiceSummariesSelector>(ResourceTypeInvoiceSummariesSelector);
