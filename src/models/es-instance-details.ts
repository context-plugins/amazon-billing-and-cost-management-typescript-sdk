import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EsInstanceDetails = {
  /** The class of instance that Amazon Web Services recommends. */
  instanceClass?: string;
  /** The size of instance that Amazon Web Services recommends. */
  instanceSize?: string;
  /** The Amazon Web Services Region of the recommended reservation. */
  region?: string;
  /** Determines whether the recommendation is for a current-generation instance. */
  currentGeneration?: boolean;
  /** Determines whether the recommended reservation is size flexible. */
  sizeFlexEligible?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const esInstanceDetailsSchema: Schema<EsInstanceDetails> = s.object<EsInstanceDetails>(
  {
    instanceClass: s.optional(s.string()),
    instanceSize: s.optional(s.string()),
    region: s.optional(s.string()),
    currentGeneration: s.optional(s.boolean()),
    sizeFlexEligible: s.optional(s.boolean()),
    _keysMap: {
      instanceClass: "InstanceClass",
      instanceSize: "InstanceSize",
      region: "Region",
      currentGeneration: "CurrentGeneration",
      sizeFlexEligible: "SizeFlexEligible",
    },
  },
  { additionalProperties: s.json() },
);
