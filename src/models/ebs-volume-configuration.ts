import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  blockStoragePerformanceConfigurationSchema,
  type BlockStoragePerformanceConfiguration,
} from "./block-storage-performance-configuration.js";
import { storageConfigurationSchema, type StorageConfiguration } from "./storage-configuration.js";

export type EbsVolumeConfiguration = {
  storage?: StorageConfiguration;
  performance?: BlockStoragePerformanceConfiguration;
  /** The Amazon Elastic Block Store attachment state. */
  attachmentState?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsVolumeConfigurationSchema: Schema<EbsVolumeConfiguration> = s.object<EbsVolumeConfiguration>(
  {
    storage: s.optional(s.lazy(() => storageConfigurationSchema)),
    performance: s.optional(s.lazy(() => blockStoragePerformanceConfigurationSchema)),
    attachmentState: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
