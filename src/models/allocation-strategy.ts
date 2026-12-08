import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strategy used for allocating instances, based on a predefined priority order or based on the
 * lowest available price.
 */
export const AllocationStrategy = {
  Prioritized: "Prioritized",
  LowestPrice: "LowestPrice",
} as const;
export type AllocationStrategy = (typeof AllocationStrategy)[keyof typeof AllocationStrategy] | (string & {});

export const allocationStrategySchema: EnumSchema<AllocationStrategy> =
  s.enumOf<AllocationStrategy>(AllocationStrategy);
