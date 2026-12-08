import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceSchema, type Service } from "./service.js";

export type DescribeServicesResponse = {
  /** The service metadata for the service or services in the response. */
  services?: Service[];
  /** The format version of the response. For example, aws_v1. */
  formatVersion?: string;
  /** The pagination token for the next set of retrievable results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeServicesResponseSchema: Schema<DescribeServicesResponse> =
  s.object<DescribeServicesResponse>(
    {
      services: s.optional(s.array(s.lazy(() => serviceSchema))),
      formatVersion: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        services: "Services",
        formatVersion: "FormatVersion",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
