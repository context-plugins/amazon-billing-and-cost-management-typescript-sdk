import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The industry that describes your business. For business-to-business (B2B) customers, specify
 * Business. For business-to-consumer (B2C) customers, specify Individual. For
 * business-to-government (B2G), specify Government.Note that certain values may not applicable for
 * the request country. Please refer to country specific information in API document.
 */
export const Sector = {
  Business: "Business",
  Individual: "Individual",
  Government: "Government",
} as const;
export type Sector = (typeof Sector)[keyof typeof Sector] | (string & {});

export const sectorSchema: EnumSchema<Sector> = s.enumOf<Sector>(Sector);
