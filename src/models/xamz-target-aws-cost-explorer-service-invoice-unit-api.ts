import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsCostExplorerServiceInvoiceUnitApi = {
  InvoicingCreateInvoiceUnit: "Invoicing.CreateInvoiceUnit",
} as const;
export type XAmzTargetAwsCostExplorerServiceInvoiceUnitApi =
  | (typeof XAmzTargetAwsCostExplorerServiceInvoiceUnitApi)[keyof typeof XAmzTargetAwsCostExplorerServiceInvoiceUnitApi]
  | (string & {});

export const xAmzTargetAwsCostExplorerServiceInvoiceUnitApiSchema: EnumSchema<XAmzTargetAwsCostExplorerServiceInvoiceUnitApi> =
  s.enumOf<XAmzTargetAwsCostExplorerServiceInvoiceUnitApi>(XAmzTargetAwsCostExplorerServiceInvoiceUnitApi);
