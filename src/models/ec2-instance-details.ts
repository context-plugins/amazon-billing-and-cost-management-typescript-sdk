import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2InstanceDetails = {
  /** The instance family of the recommended reservation. */
  family?: string;
  /** The type of instance that Amazon Web Services recommends. */
  instanceType?: string;
  /** The Amazon Web Services Region of the recommended reservation. */
  region?: string;
  /** The Availability Zone of the recommended reservation. */
  availabilityZone?: string;
  /**
   * The platform of the recommended reservation. The platform is the specific combination of
   * operating system, license model, and software on an instance.
   */
  platform?: string;
  /** Determines whether the recommended reservation is dedicated or shared. */
  tenancy?: string;
  /** Determines whether the recommendation is for a current-generation instance. */
  currentGeneration?: boolean;
  /** Determines whether the recommended reservation is size flexible. */
  sizeFlexEligible?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceDetailsSchema: Schema<Ec2InstanceDetails> = s.object<Ec2InstanceDetails>(
  {
    family: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    region: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    platform: s.optional(s.string()),
    tenancy: s.optional(s.string()),
    currentGeneration: s.optional(s.boolean()),
    sizeFlexEligible: s.optional(s.boolean()),
    _keysMap: {
      family: "Family",
      instanceType: "InstanceType",
      region: "Region",
      availabilityZone: "AvailabilityZone",
      platform: "Platform",
      tenancy: "Tenancy",
      currentGeneration: "CurrentGeneration",
      sizeFlexEligible: "SizeFlexEligible",
    },
  },
  { additionalProperties: s.json() },
);
