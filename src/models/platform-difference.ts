import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PlatformDifference = {
  Hypervisor: "HYPERVISOR",
  NetworkInterface: "NETWORK_INTERFACE",
  StorageInterface: "STORAGE_INTERFACE",
  InstanceStoreAvailability: "INSTANCE_STORE_AVAILABILITY",
  VirtualizationType: "VIRTUALIZATION_TYPE",
} as const;
export type PlatformDifference = (typeof PlatformDifference)[keyof typeof PlatformDifference] | (string & {});

export const platformDifferenceSchema: EnumSchema<PlatformDifference> =
  s.enumOf<PlatformDifference>(PlatformDifference);
