import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The e-invoice delivery status. */
export const EinvoiceDeliveryStatus = {
  Delivered: "DELIVERED",
  NotDelivered: "NOT_DELIVERED",
} as const;
export type EinvoiceDeliveryStatus =
  | (typeof EinvoiceDeliveryStatus)[keyof typeof EinvoiceDeliveryStatus]
  | (string & {});

export const einvoiceDeliveryStatusSchema: EnumSchema<EinvoiceDeliveryStatus> =
  s.enumOf<EinvoiceDeliveryStatus>(EinvoiceDeliveryStatus);
