import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AdditionalArtifact = {
  Redshift: "REDSHIFT",
  Quicksight: "QUICKSIGHT",
  Athena: "ATHENA",
} as const;
export type AdditionalArtifact = (typeof AdditionalArtifact)[keyof typeof AdditionalArtifact] | (string & {});

export const additionalArtifactSchema: EnumSchema<AdditionalArtifact> =
  s.enumOf<AdditionalArtifact>(AdditionalArtifact);
