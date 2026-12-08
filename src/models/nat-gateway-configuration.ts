import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NatGatewayConfiguration = {
  /** The number of active connections through the NAT Gateway. */
  activeConnectionCount?: number;
  /** The number of packets received from the source through the NAT Gateway. */
  packetsInFromSource?: number;
  /** The number of packets received from the destination through the NAT Gateway. */
  packetsInFromDestination?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const natGatewayConfigurationSchema: Schema<NatGatewayConfiguration> =
  s.object<NatGatewayConfiguration>(
    {
      activeConnectionCount: s.optional(s.int()),
      packetsInFromSource: s.optional(s.int()),
      packetsInFromDestination: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
