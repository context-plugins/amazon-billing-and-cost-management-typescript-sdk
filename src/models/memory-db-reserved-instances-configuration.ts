import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemoryDbReservedInstancesConfiguration = {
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
  /** How much purchasing these reserved instances costs you upfront. */
  upfrontCost?: string;
  /** How much purchasing these reserved instances costs you on a monthly basis. */
  monthlyRecurringCost?: string;
  /** The number of normalized units that Amazon Web Services recommends that you purchase. */
  normalizedUnitsToPurchase?: string;
  /** The number of instances that Amazon Web Services recommends that you purchase. */
  numberOfInstancesToPurchase?: string;
  /** The type of instance that Amazon Web Services recommends. */
  instanceType?: string;
  /** The instance family of the recommended reservation. */
  instanceFamily?: string;
  /** Determines whether the recommendation is size flexible. */
  sizeFlexEligible?: boolean;
  /** Determines whether the recommendation is for a current generation instance. */
  currentGeneration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryDbReservedInstancesConfigurationSchema: Schema<MemoryDbReservedInstancesConfiguration> =
  s.object<MemoryDbReservedInstancesConfiguration>(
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
      instanceType: s.optional(s.string()),
      instanceFamily: s.optional(s.string()),
      sizeFlexEligible: s.optional(s.boolean()),
      currentGeneration: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
