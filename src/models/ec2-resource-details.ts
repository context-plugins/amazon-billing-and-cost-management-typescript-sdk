import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2ResourceDetails = {
  /** The hourly public On-Demand rate for the instance type. */
  hourlyOnDemandRate?: string;
  /** The type of Amazon Web Services instance. */
  instanceType?: string;
  /**
   * The platform of the Amazon Web Services instance. The platform is the specific combination of
   * operating system, license model, and software on an instance.
   */
  platform?: string;
  /** The Amazon Web Services Region of the instance. */
  region?: string;
  /** The SKU of the product. */
  sku?: string;
  /** The memory capacity of the Amazon Web Services instance. */
  memory?: string;
  /** The network performance capacity of the Amazon Web Services instance. */
  networkPerformance?: string;
  /** The disk storage of the Amazon Web Services instance. This doesn't include EBS storage. */
  storage?: string;
  /** The number of VCPU cores in the Amazon Web Services instance type. */
  vcpu?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2ResourceDetailsSchema: Schema<Ec2ResourceDetails> = s.object<Ec2ResourceDetails>(
  {
    hourlyOnDemandRate: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    platform: s.optional(s.string()),
    region: s.optional(s.string()),
    sku: s.optional(s.string()),
    memory: s.optional(s.string()),
    networkPerformance: s.optional(s.string()),
    storage: s.optional(s.string()),
    vcpu: s.optional(s.string()),
    _keysMap: {
      hourlyOnDemandRate: "HourlyOnDemandRate",
      instanceType: "InstanceType",
      platform: "Platform",
      region: "Region",
      sku: "Sku",
      memory: "Memory",
      networkPerformance: "NetworkPerformance",
      storage: "Storage",
      vcpu: "Vcpu",
    },
  },
  { additionalProperties: s.json() },
);
