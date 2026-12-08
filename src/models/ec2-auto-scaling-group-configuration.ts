import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allocationStrategySchema, type AllocationStrategy } from "./allocation-strategy.js";
import { instanceConfigurationSchema, type InstanceConfiguration } from "./instance-configuration.js";
import {
  mixedInstanceConfigurationSchema,
  type MixedInstanceConfiguration,
} from "./mixed-instance-configuration.js";
import {
  typeAwsCostExplorerServiceRecommendationsApiSchema,
  type TypeAwsCostExplorerServiceRecommendationsApi,
} from "./type-aws-cost-explorer-service-recommendations-api.js";

export type Ec2AutoScalingGroupConfiguration = {
  instance?: InstanceConfiguration;
  /** A list of instance types for an EC2 Auto Scaling group with mixed instance types. */
  mixedInstances?: MixedInstanceConfiguration[];
  /**
   * The type of EC2 Auto Scaling group, showing whether it consists of a single instance type or
   * mixed instance types.
   */
  type?: TypeAwsCostExplorerServiceRecommendationsApi;
  /**
   * The strategy used for allocating instances, based on a predefined priority order or based on
   * the lowest available price.
   */
  allocationStrategy?: AllocationStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2AutoScalingGroupConfigurationSchema: Schema<Ec2AutoScalingGroupConfiguration> =
  s.object<Ec2AutoScalingGroupConfiguration>(
    {
      instance: s.optional(s.lazy(() => instanceConfigurationSchema)),
      mixedInstances: s.optional(s.array(s.lazy(() => mixedInstanceConfigurationSchema))),
      type: s.optional(s.lazy(() => typeAwsCostExplorerServiceRecommendationsApiSchema)),
      allocationStrategy: s.optional(s.lazy(() => allocationStrategySchema)),
    },
    { additionalProperties: s.json() },
  );
