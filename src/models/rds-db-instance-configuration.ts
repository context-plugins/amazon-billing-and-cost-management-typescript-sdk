import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dbInstanceConfigurationSchema, type DbInstanceConfiguration } from "./db-instance-configuration.js";

export type RdsDbInstanceConfiguration = {
  instance?: DbInstanceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsDbInstanceConfigurationSchema: Schema<RdsDbInstanceConfiguration> =
  s.object<RdsDbInstanceConfiguration>(
    {
      instance: s.optional(s.lazy(() => dbInstanceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
