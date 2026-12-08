import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type GetAttributeValuesResponse = {
  /**
   * The list of values for an attribute. For example, Throughput Optimized HDD and Provisioned IOPS
   * are two available values for the AmazonEC2 volumeType.
   */
  attributeValues?: AttributeValue[];
  /** The pagination token that indicates the next set of results to retrieve. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAttributeValuesResponseSchema: Schema<GetAttributeValuesResponse> =
  s.object<GetAttributeValuesResponse>(
    {
      attributeValues: s.optional(s.array(s.lazy(() => attributeValueSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        attributeValues: "AttributeValues",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
