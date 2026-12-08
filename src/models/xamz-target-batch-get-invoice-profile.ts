import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchGetInvoiceProfile = {
  InvoicingBatchGetInvoiceProfile: "Invoicing.BatchGetInvoiceProfile",
} as const;
export type XAmzTargetBatchGetInvoiceProfile =
  | (typeof XAmzTargetBatchGetInvoiceProfile)[keyof typeof XAmzTargetBatchGetInvoiceProfile]
  | (string & {});

export const xAmzTargetBatchGetInvoiceProfileSchema: EnumSchema<XAmzTargetBatchGetInvoiceProfile> =
  s.enumOf<XAmzTargetBatchGetInvoiceProfile>(XAmzTargetBatchGetInvoiceProfile);
