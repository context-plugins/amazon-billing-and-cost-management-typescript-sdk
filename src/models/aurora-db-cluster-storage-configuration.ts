import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuroraDbClusterStorageConfiguration = {
  /** The storage type to associate with the Aurora DB cluster. */
  storageType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auroraDbClusterStorageConfigurationSchema: Schema<AuroraDbClusterStorageConfiguration> =
  s.object<AuroraDbClusterStorageConfiguration>(
    {
      storageType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
