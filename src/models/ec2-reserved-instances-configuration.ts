import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2ReservedInstancesConfiguration = {
  /** The account scope for which you want recommendations. */
  accountScope?: string;
  /** The service for which you want recommendations. */
  service?: string;
  /** The reserved instances recommendation term in years. */
  term?: string;
  /** The payment option for the commitment. */
  paymentOption?: string;
  /** The Amazon Web Services Region of the commitment. */
  reservedInstancesRegion?: string;
  /** How much purchasing this instance costs you upfront. */
  upfrontCost?: string;
  /** How much purchasing these reserved instances costs you on a monthly basis. */
  monthlyRecurringCost?: string;
  /** The number of normalized units that Amazon Web Services recommends that you purchase. */
  normalizedUnitsToPurchase?: string;
  /** The number of instances that Amazon Web Services recommends that you purchase. */
  numberOfInstancesToPurchase?: string;
  /** Indicates whether the recommendation is for standard or convertible reservations. */
  offeringClass?: string;
  /** The instance family of the recommended reservation. */
  instanceFamily?: string;
  /** The type of instance that Amazon Web Services recommends. */
  instanceType?: string;
  /** Determines whether the recommendation is for a current generation instance. */
  currentGeneration?: string;
  /**
   * The platform of the recommended reservation. The platform is the specific combination of
   * operating system, license model, and software on an instance.
   */
  platform?: string;
  /** Determines whether the recommended reservation is dedicated or shared. */
  tenancy?: string;
  /** Determines whether the recommendation is size flexible. */
  sizeFlexEligible?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ReservedInstancesConfigurationSchema: Schema<Ec2ReservedInstancesConfiguration> =
  s.object<Ec2ReservedInstancesConfiguration>(
    {
      accountScope: s.optional(s.string()),
      service: s.optional(s.string()),
      term: s.optional(s.string()),
      paymentOption: s.optional(s.string()),
      reservedInstancesRegion: s.optional(s.string()),
      upfrontCost: s.optional(s.string()),
      monthlyRecurringCost: s.optional(s.string()),
      normalizedUnitsToPurchase: s.optional(s.string()),
      numberOfInstancesToPurchase: s.optional(s.string()),
      offeringClass: s.optional(s.string()),
      instanceFamily: s.optional(s.string()),
      instanceType: s.optional(s.string()),
      currentGeneration: s.optional(s.string()),
      platform: s.optional(s.string()),
      tenancy: s.optional(s.string()),
      sizeFlexEligible: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
