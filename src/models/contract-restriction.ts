import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContractRestriction = {
  AttestationSelfServiceBlocked: "ATTESTATION_SELF_SERVICE_BLOCKED",
} as const;
export type ContractRestriction =
  | (typeof ContractRestriction)[keyof typeof ContractRestriction]
  | (string & {});

export const contractRestrictionSchema: EnumSchema<ContractRestriction> =
  s.enumOf<ContractRestriction>(ContractRestriction);
