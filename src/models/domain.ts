import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The billing domain for this segment. The following values are valid: PRO_FORMA - Data shaped by
 * Billing Conductor that doesn't reflect the final charges owed to Amazon Web Services. BILLABLE -
 * Data that represents the final charges owed to Amazon Web Services.
 */
export const Domain = {
  Billable: "BILLABLE",
  ProForma: "PRO_FORMA",
} as const;
export type Domain = (typeof Domain)[keyof typeof Domain] | (string & {});

export const domainSchema: EnumSchema<Domain> = s.enumOf<Domain>(Domain);
