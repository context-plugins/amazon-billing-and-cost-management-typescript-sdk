import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StorageConfiguration = {
  /** The storage type. */
  type?: string;
  /** The storage volume. */
  sizeInGb?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageConfigurationSchema: Schema<StorageConfiguration> = s.object<StorageConfiguration>(
  {
    type: s.optional(s.string()),
    sizeInGb: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
