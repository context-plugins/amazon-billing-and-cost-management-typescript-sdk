import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The industry information that tells the Tax Settings API if you're subject to additional
 * withholding taxes. This information required for business-to-business (B2B) customers. This
 * information is conditionally mandatory for B2B customers who are subject to KDV tax.
 */
export const Industries = {
  CirculatingOrg: "CirculatingOrg",
  ProfessionalOrg: "ProfessionalOrg",
  Banks: "Banks",
  Insurance: "Insurance",
  PensionAndBenefitFunds: "PensionAndBenefitFunds",
  DevelopmentAgencies: "DevelopmentAgencies",
} as const;
export type Industries = (typeof Industries)[keyof typeof Industries] | (string & {});

export const industriesSchema: EnumSchema<Industries> = s.enumOf<Industries>(Industries);
