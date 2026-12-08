import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dynamoDbCapacityDetailsSchema, type DynamoDbCapacityDetails } from "./dynamo-db-capacity-details.js";

export type ReservedCapacityDetails = {
  dynamoDbCapacityDetails?: DynamoDbCapacityDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservedCapacityDetailsSchema: Schema<ReservedCapacityDetails> =
  s.object<ReservedCapacityDetails>(
    {
      dynamoDbCapacityDetails: s.optional(s.lazy(() => dynamoDbCapacityDetailsSchema)),
      _keysMap: {
        dynamoDbCapacityDetails: "DynamoDBCapacityDetails",
      },
    },
    { additionalProperties: s.json() },
  );
