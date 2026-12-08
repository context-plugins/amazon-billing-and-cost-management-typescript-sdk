import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComputeConfiguration = {
  /** The number of vCPU cores in the resource. */
  vCpu?: number;
  /** The memory size of the resource. */
  memorySizeInMb?: number;
  /** The architecture of the resource. */
  architecture?: string;
  /**
   * The platform of the resource. The platform is the specific combination of operating system,
   * license model, and software on an instance.
   */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeConfigurationSchema: Schema<ComputeConfiguration> = s.object<ComputeConfiguration>(
  {
    vCpu: s.optional(s.float64()),
    memorySizeInMb: s.optional(s.int()),
    architecture: s.optional(s.string()),
    platform: s.optional(s.string()),
    _keysMap: {
      memorySizeInMb: "memorySizeInMB",
    },
  },
  { additionalProperties: s.json() },
);
