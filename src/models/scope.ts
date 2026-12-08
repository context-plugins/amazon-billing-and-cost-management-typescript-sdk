import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope of pricing rule that indicates if it is globally applicable, or if it is
 * service-specific.
 */
export const Scope = {
  Global: "GLOBAL",
  Service: "SERVICE",
  BillingEntity: "BILLING_ENTITY",
  Sku: "SKU",
} as const;
export type Scope = (typeof Scope)[keyof typeof Scope] | (string & {});

export const scopeSchema: EnumSchema<Scope> = s.enumOf<Scope>(Scope);
