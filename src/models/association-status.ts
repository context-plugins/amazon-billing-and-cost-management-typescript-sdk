import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the contract is currently associated with your account. Valid values are
 * ASSOCIATED and NOT_ASSOCIATED. ASSOCIATED means the contract is associated with your account.
 * NOT_ASSOCIATED means the contract is not associated with your account.
 */
export const AssociationStatus = {
  Associated: "ASSOCIATED",
  NotAssociated: "NOT_ASSOCIATED",
} as const;
export type AssociationStatus = (typeof AssociationStatus)[keyof typeof AssociationStatus] | (string & {});

export const associationStatusSchema: EnumSchema<AssociationStatus> =
  s.enumOf<AssociationStatus>(AssociationStatus);
