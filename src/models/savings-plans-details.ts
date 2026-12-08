import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavingsPlansDetails = {
  /**
   * A collection of Amazon Web Services resources in a geographic area. Each Amazon Web Services
   * Region is isolated and independent of the other Regions.
   */
  region?: string;
  /** A group of instance types that Savings Plans applies to. */
  instanceFamily?: string;
  /** The unique ID that's used to distinguish Savings Plans from one another. */
  offeringId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savingsPlansDetailsSchema: Schema<SavingsPlansDetails> = s.object<SavingsPlansDetails>(
  {
    region: s.optional(s.string()),
    instanceFamily: s.optional(s.string()),
    offeringId: s.optional(s.string()),
    _keysMap: {
      region: "Region",
      instanceFamily: "InstanceFamily",
      offeringId: "OfferingId",
    },
  },
  { additionalProperties: s.json() },
);
