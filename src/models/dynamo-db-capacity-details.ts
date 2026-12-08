import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DynamoDbCapacityDetails = {
  /** The capacity unit of the recommended reservation. */
  capacityUnits?: string;
  /** The Amazon Web Services Region of the recommended reservation. */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDbCapacityDetailsSchema: Schema<DynamoDbCapacityDetails> =
  s.object<DynamoDbCapacityDetails>(
    {
      capacityUnits: s.optional(s.string()),
      region: s.optional(s.string()),
      _keysMap: {
        capacityUnits: "CapacityUnits",
        region: "Region",
      },
    },
    { additionalProperties: s.json() },
  );
