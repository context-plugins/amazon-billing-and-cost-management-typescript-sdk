import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offeringClassSchema, type OfferingClass } from "./offering-class.js";

export type Ec2Specification = {
  /** Indicates whether you want a recommendation for standard or convertible reservations. */
  offeringClass?: OfferingClass;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2SpecificationSchema: Schema<Ec2Specification> = s.object<Ec2Specification>(
  {
    offeringClass: s.optional(s.lazy(() => offeringClassSchema)),
    _keysMap: {
      offeringClass: "OfferingClass",
    },
  },
  { additionalProperties: s.json() },
);
