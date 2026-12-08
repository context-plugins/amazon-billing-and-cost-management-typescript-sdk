import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope of pricing rule that indicates if it's globally applicable, or it's service-specific.
 */
export const ScopeVariantAnoapg = {
  Global: "GLOBAL",
  Service: "SERVICE",
  BillingEntity: "BILLING_ENTITY",
  Sku: "SKU",
} as const;
export type ScopeVariantAnoapg = (typeof ScopeVariantAnoapg)[keyof typeof ScopeVariantAnoapg] | (string & {});

export const scopeVariantAnoapgSchema: EnumSchema<ScopeVariantAnoapg> =
  s.enumOf<ScopeVariantAnoapg>(ScopeVariantAnoapg);
