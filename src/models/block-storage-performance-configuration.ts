import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BlockStoragePerformanceConfiguration = {
  /** The number of I/O operations per second. */
  iops?: number;
  /** The throughput that the volume supports. */
  throughput?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockStoragePerformanceConfigurationSchema: Schema<BlockStoragePerformanceConfiguration> =
  s.object<BlockStoragePerformanceConfiguration>(
    {
      iops: s.optional(s.float64()),
      throughput: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
