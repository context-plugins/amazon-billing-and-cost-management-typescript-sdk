import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DiskResourceUtilization = {
  /** The maximum number of read operations per second. */
  diskReadOpsPerSecond?: string;
  /** The maximum number of write operations per second. */
  diskWriteOpsPerSecond?: string;
  /** The maximum read throughput operations per second. */
  diskReadBytesPerSecond?: string;
  /** The maximum write throughput operations per second. */
  diskWriteBytesPerSecond?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const diskResourceUtilizationSchema: Schema<DiskResourceUtilization> =
  s.object<DiskResourceUtilization>(
    {
      diskReadOpsPerSecond: s.optional(s.string()),
      diskWriteOpsPerSecond: s.optional(s.string()),
      diskReadBytesPerSecond: s.optional(s.string()),
      diskWriteBytesPerSecond: s.optional(s.string()),
      _keysMap: {
        diskReadOpsPerSecond: "DiskReadOpsPerSecond",
        diskWriteOpsPerSecond: "DiskWriteOpsPerSecond",
        diskReadBytesPerSecond: "DiskReadBytesPerSecond",
        diskWriteBytesPerSecond: "DiskWriteBytesPerSecond",
      },
    },
    { additionalProperties: s.json() },
  );
