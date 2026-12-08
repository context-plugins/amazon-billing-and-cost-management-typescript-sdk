import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The classification of the contract. Valid values are Cross-Service, Service-Specific, and Other.
 * Cross-Service applies across multiple Amazon Web Services services. Service-Specific applies to a
 * specific Amazon Web Services service. Other applies to other arrangements.
 */
export const ContractType = {
  CrossService: "Cross-Service",
  ServiceSpecific: "Service-Specific",
  Other: "Other",
} as const;
export type ContractType = (typeof ContractType)[keyof typeof ContractType] | (string & {});

export const contractTypeSchema: EnumSchema<ContractType> = s.enumOf<ContractType>(ContractType);
