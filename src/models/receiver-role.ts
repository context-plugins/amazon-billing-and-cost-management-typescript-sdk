import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The role of the invoice receiver to filter by. When ReceiverRole is specified: Data is available
 * starting 2025-06-01. Queries for periods before 2025-06-01 return a validation error.
 * TimeInterval supports a time interval of up to 5 years. Without ReceiverRole, TimeInterval is
 * limited to one month.
 */
export const ReceiverRole = {
  Seller: "SELLER",
  Reseller: "RESELLER",
  Buyer: "BUYER",
} as const;
export type ReceiverRole = (typeof ReceiverRole)[keyof typeof ReceiverRole] | (string & {});

export const receiverRoleSchema: EnumSchema<ReceiverRole> = s.enumOf<ReceiverRole>(ReceiverRole);
