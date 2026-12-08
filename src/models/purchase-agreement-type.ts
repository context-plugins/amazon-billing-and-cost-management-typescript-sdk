import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of purchase agreement (e.g., Reserved Instance, Savings Plan). */
export const PurchaseAgreementType = {
  SavingsPlans: "SAVINGS_PLANS",
  ReservedInstance: "RESERVED_INSTANCE",
} as const;
export type PurchaseAgreementType =
  | (typeof PurchaseAgreementType)[keyof typeof PurchaseAgreementType]
  | (string & {});

export const purchaseAgreementTypeSchema: EnumSchema<PurchaseAgreementType> =
  s.enumOf<PurchaseAgreementType>(PurchaseAgreementType);
