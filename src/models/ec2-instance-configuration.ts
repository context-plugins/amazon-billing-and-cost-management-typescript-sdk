import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceConfigurationSchema, type InstanceConfiguration } from "./instance-configuration.js";

export type Ec2InstanceConfiguration = {
  instance?: InstanceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceConfigurationSchema: Schema<Ec2InstanceConfiguration> =
  s.object<Ec2InstanceConfiguration>(
    {
      instance: s.optional(s.lazy(() => instanceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
