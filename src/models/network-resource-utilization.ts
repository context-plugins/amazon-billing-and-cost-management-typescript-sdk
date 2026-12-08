import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkResourceUtilization = {
  /** The network inbound throughput utilization measured in Bytes per second (Bps). */
  networkInBytesPerSecond?: string;
  /** The network outbound throughput utilization measured in Bytes per second (Bps). */
  networkOutBytesPerSecond?: string;
  /** The network inbound packets that are measured in packets per second. */
  networkPacketsInPerSecond?: string;
  /** The network outbound packets that are measured in packets per second. */
  networkPacketsOutPerSecond?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkResourceUtilizationSchema: Schema<NetworkResourceUtilization> =
  s.object<NetworkResourceUtilization>(
    {
      networkInBytesPerSecond: s.optional(s.string()),
      networkOutBytesPerSecond: s.optional(s.string()),
      networkPacketsInPerSecond: s.optional(s.string()),
      networkPacketsOutPerSecond: s.optional(s.string()),
      _keysMap: {
        networkInBytesPerSecond: "NetworkInBytesPerSecond",
        networkOutBytesPerSecond: "NetworkOutBytesPerSecond",
        networkPacketsInPerSecond: "NetworkPacketsInPerSecond",
        networkPacketsOutPerSecond: "NetworkPacketsOutPerSecond",
      },
    },
    { additionalProperties: s.json() },
  );
