import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EbsResourceUtilization = {
  /** The maximum number of read operations per second. */
  ebsReadOpsPerSecond?: string;
  /** The maximum number of write operations per second. */
  ebsWriteOpsPerSecond?: string;
  /** The maximum size of read operations per second */
  ebsReadBytesPerSecond?: string;
  /** The maximum size of write operations per second. */
  ebsWriteBytesPerSecond?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsResourceUtilizationSchema: Schema<EbsResourceUtilization> = s.object<EbsResourceUtilization>(
  {
    ebsReadOpsPerSecond: s.optional(s.string()),
    ebsWriteOpsPerSecond: s.optional(s.string()),
    ebsReadBytesPerSecond: s.optional(s.string()),
    ebsWriteBytesPerSecond: s.optional(s.string()),
    _keysMap: {
      ebsReadOpsPerSecond: "EbsReadOpsPerSecond",
      ebsWriteOpsPerSecond: "EbsWriteOpsPerSecond",
      ebsReadBytesPerSecond: "EbsReadBytesPerSecond",
      ebsWriteBytesPerSecond: "EbsWriteBytesPerSecond",
    },
  },
  { additionalProperties: s.json() },
);
