import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compression type for the data export. */
export const Compression = {
  Gzip: "GZIP",
  Parquet: "PARQUET",
  Zip: "ZIP",
} as const;
export type Compression = (typeof Compression)[keyof typeof Compression] | (string & {});

export const compressionSchema: EnumSchema<Compression> = s.enumOf<Compression>(Compression);
