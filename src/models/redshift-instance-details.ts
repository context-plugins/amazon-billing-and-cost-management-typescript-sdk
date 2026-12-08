import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftInstanceDetails = {
  /** The instance family of the recommended reservation. */
  family?: string;
  /** The type of node that Amazon Web Services recommends. */
  nodeType?: string;
  /** The Amazon Web Services Region of the recommended reservation. */
  region?: string;
  /** Determines whether the recommendation is for a current-generation instance. */
  currentGeneration?: boolean;
  /** Determines whether the recommended reservation is size flexible. */
  sizeFlexEligible?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftInstanceDetailsSchema: Schema<RedshiftInstanceDetails> =
  s.object<RedshiftInstanceDetails>(
    {
      family: s.optional(s.string()),
      nodeType: s.optional(s.string()),
      region: s.optional(s.string()),
      currentGeneration: s.optional(s.boolean()),
      sizeFlexEligible: s.optional(s.boolean()),
      _keysMap: {
        family: "Family",
        nodeType: "NodeType",
        region: "Region",
        currentGeneration: "CurrentGeneration",
        sizeFlexEligible: "SizeFlexEligible",
      },
    },
    { additionalProperties: s.json() },
  );
